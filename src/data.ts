import { TravelProfile, ItineraryResponse } from "./types";

export interface SampleDestination {
  id: string;
  name: string;
  country: string;
  suggestedDuration: number;
  suggestedBudget: "backpacker" | "mid-range" | "luxury";
  suggestedStyle: "adventure" | "relaxation" | "cultural exploration" | "family-friendly";
  suggestedInterests: string[];
  bannerGradient: string;
  description: string;
}

export const SAMPLE_DESTINATIONS: SampleDestination[] = [
  {
    id: "sri-lanka",
    name: "Colombo, Kandy, Ella & Mirissa",
    country: "Sri Lanka",
    suggestedDuration: 7,
    suggestedBudget: "backpacker",
    suggestedStyle: "adventure",
    suggestedInterests: ["Hiking", "Tea Plantations", "Wildlife", "Temples", "Beaches"],
    bannerGradient: "from-teal-600 to-emerald-700",
    description: "Scenic railways, mist-clad ancient temples, high peaks, and wild safaris on a budget."
  },
  {
    id: "japan",
    name: "Tokyo, Kyoto & Osaka",
    country: "Japan",
    suggestedDuration: 6,
    suggestedBudget: "luxury",
    suggestedStyle: "cultural exploration",
    suggestedInterests: ["History", "Temples", "Street Food", "Photography", "Shopping"],
    bannerGradient: "from-rose-600 to-amber-600",
    description: "Ultra-fast bullet trains, Michelin-starred fare, historical shrines, and digital hubs."
  },
  {
    id: "italy-amalfi",
    name: "Sorrento, Positano & Capri",
    country: "Amalfi Coast, Italy",
    suggestedDuration: 5,
    suggestedBudget: "luxury",
    suggestedStyle: "relaxation",
    suggestedInterests: ["Beaches", "Photography", "History", "Street Food"],
    bannerGradient: "from-blue-600 to-indigo-700",
    description: "Perched pastel houses, crystal waters, slow private yacht tours, and sunset terraced dinings."
  },
  {
    id: "iceland",
    name: "Reykjavik, Vik & Golden Circle",
    country: "Iceland",
    suggestedDuration: 5,
    suggestedBudget: "mid-range",
    suggestedStyle: "adventure",
    suggestedInterests: ["Hiking", "Wildlife", "Photography", "Beaches"],
    bannerGradient: "from-cyan-600 to-blue-800",
    description: "Epic volcanic geysers, thermal lagoons, black sand sea towers, and basalt structural columns."
  }
];

export const POPULAR_INTERESTS = [
  "Beaches",
  "Hiking",
  "Temples",
  "Street Food",
  "Wildlife",
  "Photography",
  "Tea Plantations",
  "Surfing",
  "Shopping",
  "History",
  "Nightlife",
  "Museums",
  "Local Markets",
  "Yoga & Wellness"
];

export const INITIAL_ITINERARY: ItineraryResponse = {
  user_summary: "An adventurous 7-day budget backpacking expedition through Sri Lanka's high peaks, sacred temples, tea estates, and tropical south coast beaches.",
  recommendations: {
    accommodations_style: "Dynamic, social backpacking hostels, mountain homestays, and budget beachfront cabins.",
    transport_style: "Scenic regional second-class mountain trains, cheap public buses, and local tuk-tuks for adventure commutes."
  },
  price_prediction: {
    estimated_accommodation_total_lkr: 28000,
    estimated_transport_total_lkr: 14000,
    estimated_food_activities_total_lkr: 28000,
    estimated_unforeseen_buffer_lkr: 10000,
    estimated_total_cost_lkr: 80000,
    price_prediction_explanation: "Estimated at approx. 11,400 LKR per day. Hostels average 4,000 LKR/night; public buses & trains are very cheap (around 500-1,550 LKR per long journey); local Sri Lankan street food & self-guided treks keep active expenses exceptionally low."
  },
  itinerary: [
    {
      day: "Day 1",
      location: "Colombo (Arrival)",
      activities: [
        "Arrive in Colombo and navigate Pettah Markets for delicious, cheap egg hoppers and street food.",
        "Join a sunset walk along Galle Face Green with tea stalls and seaside ocean breeze."
      ]
    },
    {
      day: "Day 2",
      location: "Colombo to Kandy (Hill Country)",
      activities: [
        "Take the legendary early morning highland passenger train climbing through the misty visual tunnels.",
        "Gather at the Temple of the Sacred Tooth Relic during peaceful evening drumming ceremonies."
      ]
    },
    {
      day: "Day 3",
      location: "Kandy to Ella (Intercity Railway Scenic)",
      activities: [
        "Embark on the iconic 6-hour train voyage to Ella, sitting by the open cabin door facing deep valleys.",
        "Dine on cheap and spectacular 10-piece Sri Lankan Rice & Curry in a sleepy Ella mountain shack."
      ]
    },
    {
      day: "Day 4",
      location: "Ella Peak Highlands",
      activities: [
        "Wake up at dawn to trek up Ella Rock for stunning bird's-eye views above the clouds.",
        "Hike along local railway sleepway tracks to witness and picture the architectural Nine Arch Bridge."
      ]
    },
    {
      day: "Day 5",
      location: "Ella to Mirissa Coastline",
      activities: [
        "Board the public bus descending Ella Gap down to the tropical Southern coast beaches.",
        "Climb Coconut Tree Hill in Mirissa just in time for a crimson sunset over the Indian Ocean."
      ]
    },
    {
      day: "Day 6",
      location: "Mirissa Marine Exploration",
      activities: [
        "Snorkel with giant green marine turtles at the secret beach cove of Polhena.",
        "Unwind with a budget surfing lesson at Weligama bay or share stories around beach bonfire drums."
      ]
    },
    {
      day: "Day 7",
      location: "Mirissa to Colombo (Departure)",
      activities: [
        "Board the coastal ocean-side train back to Colombo, picking up local souvenirs before heading home."
      ]
    }
  ]
};
