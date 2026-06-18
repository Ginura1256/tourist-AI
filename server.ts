import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini Client with User-Agent set for telemetry
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined or configured in Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Helper function to extract exact retryDelay from different Gemini SDK error variations
function extractRetryDelay(err: any): number | null {
  try {
    let errorObj = err;
    if (err && typeof err === "object") {
      if (err.status === 429 || err.statusCode === 429) {
        // Handled directly
      }
      if (err.error && typeof err.error === "object") {
        errorObj = err.error;
      }
    }

    // Try parsing the message if it has a stringified JSON representation from Gemini API
    if (err && err.message && typeof err.message === "string") {
      const jsonMatch = err.message.match(/\{.*\}/s);
      if (jsonMatch) {
        try {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed && parsed.error) {
            errorObj = parsed.error;
          } else if (parsed) {
            errorObj = parsed;
          }
        } catch (_) {}
      }
    }

    // Traverse details list for quota's google.rpc.RetryInfo
    if (errorObj && Array.isArray(errorObj.details)) {
      for (const detail of errorObj.details) {
        if (detail && detail.retryDelay) {
          const retryStr = String(detail.retryDelay);
          const numMatch = retryStr.match(/^([\d.]+)/);
          if (numMatch) {
            return parseFloat(numMatch[1]);
          }
        }
      }
    }

    // Secondary fallback: extract from raw message with regex matching e.g. "please retry in 21.61s"
    if (err && err.message && typeof err.message === "string") {
      const retryInMatch = err.message.match(/retry in ([\d.]+)s/i);
      if (retryInMatch) {
        return parseFloat(retryInMatch[1]);
      }
    }
  } catch (e) {
    console.error("Error during retry delay extraction:", e);
  }
  return null;
}

// ITINERARY GENERATION ENDPOINT
app.post("/api/generate-itinerary", async (req, res) => {
  try {
    const { destination, duration, budget, travel_style, interests } = req.body;

    if (!destination || !duration || !budget || !travel_style) {
      return res.status(400).json({ error: "Missing required profile fields: destination, duration, budget, travel_style" });
    }

    const ai = getGeminiClient();

    // Implement a robust retry mechanism with exponential backoff for the Gemini API rate limits & spike demand errors
    const maxRetries = 4;
    let baseDelay = 1500; // milliseconds
    let result = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        result = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: `Generate a personalized travel itinerary based on this user profile:
Destination: ${destination}
Duration: ${duration} Code (e.g. 5 days)
Budget Tier: ${budget} (e.g. backpacker, mid-range, luxury)
Travel Style: ${travel_style} (e.g. adventure, relaxation, cultural exploration, family-friendly)
Interests: ${interests && interests.length > 0 ? interests.join(", ") : "general sightseeing"}.

Remember the strict constraints:
- Tailor geographic route logically so movement makes physical sense.
- Tailor accommodation and transit recommendations strictly to the budget tier. For example: 'backpacker' gets hostels, local buses, and trains; 'luxury' gets 5-star beach resorts, villas, and private drivers.
- Tailor the activities precisely around the chosen interests and travel style.
- Provide highly accurate price predictions for the entire trip strictly in Sri Lankan Rupees (LKR).
- For the budget tiers, compute realistic Sri Lanka local cost predictions assuming:
  * "backpacker": Accommodation: ~4,000 LKR/night; Transport: ~2,000 LKR/day; Food & activities: ~4,000 LKR/day.
  * "mid-range": Accommodation: ~22,000 LKR/night; Transport: ~8,000 LKR/day; Food & activities: ~14,000 LKR/day.
  * "luxury": Accommodation: ~120,000 LKR/night; Transport: ~45,000 LKR/day; Food & activities: ~35,000 LKR/day.
- Calculate cost totals logically across the trip duration (${duration} days) and return them as integers:
  * estimated_accommodation_total_lkr: total accommodation for the nights
  * estimated_transport_total_lkr: total transportation for the days
  * estimated_food_activities_total_lkr: total food, entry tickets, and activities
  * estimated_unforeseen_buffer_lkr: an appropriate buffer (approx 10-15% of the values)
  * estimated_total_cost_lkr: literal sum of the four parts`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                user_summary: {
                  type: Type.STRING,
                  description: "A brief summary of the traveler and their trip goal."
                },
                recommendations: {
                  type: Type.OBJECT,
                  properties: {
                    accommodations_style: {
                      type: Type.STRING,
                      description: "Type of places to stay fitting the budget tier (e.g., hostels, eco-lodges, luxury resorts)"
                    },
                    transport_style: {
                      type: Type.STRING,
                      description: "Recommended transport fitting the budget tier (e.g., public buses, train, private car hire, rental scooter)"
                    }
                  },
                  required: ["accommodations_style", "transport_style"]
                },
                price_prediction: {
                  type: Type.OBJECT,
                  properties: {
                    estimated_accommodation_total_lkr: {
                      type: Type.INTEGER,
                      description: "Total projected accommodation cost in LKR."
                    },
                    estimated_transport_total_lkr: {
                      type: Type.INTEGER,
                      description: "Total projected transport and fuel cost in LKR."
                    },
                    estimated_food_activities_total_lkr: {
                      type: Type.INTEGER,
                      description: "Total projected food, dine-outs, and activity entrance fees in LKR."
                    },
                    estimated_unforeseen_buffer_lkr: {
                      type: Type.INTEGER,
                      description: "Emergency or miscellaneous buffer in LKR."
                    },
                    estimated_total_cost_lkr: {
                      type: Type.INTEGER,
                      description: "Literal sum of accommodation, transport, food/activities and buffer in LKR."
                    },
                    price_prediction_explanation: {
                      type: Type.STRING,
                      description: "A compact explanation detailing how these accurate Sri Lankan local costs were derived based on the selected budget tier and stays."
                    }
                  },
                  required: [
                    "estimated_accommodation_total_lkr",
                    "estimated_transport_total_lkr",
                    "estimated_food_activities_total_lkr",
                    "estimated_unforeseen_buffer_lkr",
                    "estimated_total_cost_lkr",
                    "price_prediction_explanation"
                  ]
                },
                itinerary: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      day: {
                        type: Type.STRING,
                        description: "Explicit day identifier, e.g. 'Day 1', 'Day 2'"
                      },
                      location: {
                        type: Type.STRING,
                        description: "Specific city, town, or neighborhood"
                      },
                      activities: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.STRING
                        },
                        description: "Two to three highly specific, fun, localized activities matching style and interests"
                      }
                    },
                    required: ["day", "location", "activities"]
                  }
                }
              },
              required: ["user_summary", "recommendations", "price_prediction", "itinerary"]
            }
          }
        });
        break; // break loop on success
      } catch (err: any) {
        console.warn(`[Gemini API] Generation attempt ${attempt} failed:`, err);
        const errMessage = (err?.message || "").toLowerCase();
        
        // Match rate limit code 429, resource exhaustion, or transient high demand code 503
        const isRateLimit = errMessage.includes("429") || errMessage.includes("quota") || errMessage.includes("exhausted") || err?.status === 429 || err?.statusCode === 429;
        const isDemandOrUnavailable = errMessage.includes("503") || errMessage.includes("unavailable") || errMessage.includes("demand") || errMessage.includes("temporarily") || err?.status === 503 || err?.statusCode === 503;
        
        if ((isRateLimit || isDemandOrUnavailable) && attempt < maxRetries) {
          let delayMs = baseDelay * Math.pow(2, attempt - 1) * (0.8 + Math.random() * 0.4);

          if (isRateLimit) {
            const extractedSecs = extractRetryDelay(err);
            if (extractedSecs !== null) {
              // Convert to milliseconds and add a small 500ms pad to ensure the limit resets safely on standard Google clock skew
              delayMs = (extractedSecs * 1000) + 500;
              console.log(`[Gemini API] Extracted accurate retryDelay: ${extractedSecs}s. Pausing for identical ${Math.round(delayMs)}ms sleep duration before retrying...`);
            } else {
              console.log(`[Gemini API] Rate limit hit. Extractor fallback to exponential backoff delay of ${Math.round(delayMs)}ms.`);
            }
          } else {
            console.log(`[Gemini API] High temporary demand 503 detected. Exponential backoff delay of ${Math.round(delayMs)}ms.`);
          }

          await new Promise((resolve) => setTimeout(resolve, delayMs));
        } else {
          throw err;
        }
      }
    }

    if (!result) {
      throw new Error("Unable to obtain a response from the personalization model after multiple attempts.");
    }

    const text = result.text;
    if (!text) {
      throw new Error("No response content generated from Gemini.");
    }

    // Parse the JSON representation returned from Gemini to serve back to requester
    const itineraryData = JSON.parse(text);
    return res.json(itineraryData);
  } catch (err: any) {
    console.error("Itinerary generation failed:", err);
    return res.status(500).json({ error: err.message || "An unexpected error occurred while generating your itinerary." });
  }
});

// VITE DEVELOPMENT MIDDLEWARE OR STATIC FILES FOR PRODUCTION
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Travel Agent Server booting on http://localhost:${PORT}`);
  });
}

startServer();
