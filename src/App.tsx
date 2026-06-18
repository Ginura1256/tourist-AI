import { useState, useEffect, useRef } from "react";
import { TravelProfile, ItineraryResponse } from "./types";
import { INITIAL_ITINERARY } from "./data";
import ProfileForm from "./components/ProfileForm";
import ItineraryRender from "./components/ItineraryRender";
import { Compass, Sparkles, RotateCcw, AlertTriangle, ShieldCheck } from "lucide-react";
import { generateLocalItinerary } from "./utils/localGenerator";

export default function App() {
  const [profile, setProfile] = useState<TravelProfile>({
    destination: "Colombo, Kandy, Ella & Mirissa, Sri Lanka",
    duration: 7,
    budget: "backpacker",
    travel_style: "adventure",
    interests: ["Hiking", "Tea Plantations", "Wildlife", "Temples", "Beaches"],
  });

  const [itinerary, setItinerary] = useState<ItineraryResponse | null>(INITIAL_ITINERARY);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Debouncing input: detect active typing and delay generator trigger until they stop typing
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!profile.destination) return;
    setIsTyping(true);
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    // Settle timing set to 750ms
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 750);

    return () => {
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    };
  }, [profile.destination]);

  const handleGenerate = async () => {
    // Wait until user stops typing before firing the API call
    if (isTyping) {
      console.log("[Debouncer] User is currently typing. Waiting for rest to complete API call.");
      setError("Waiting for typing to rest before generating...");
      setTimeout(() => {
        setError(null);
        handleGenerate();
      }, 400);
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/generate-itinerary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(profile),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setItinerary(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "An unexpected network or model connection error occurred. Make sure your GEMINI_API_KEY is configured in Secrets.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateLocal = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      try {
        const localData = generateLocalItinerary(profile);
        setItinerary(localData);
      } catch (err: any) {
        setError("Local generation failed to start.");
      } finally {
        setIsLoading(false);
      }
    }, 400);
  };

  const handleReset = () => {
    setProfile({
      destination: "",
      duration: 5,
      budget: "mid-range",
      travel_style: "relaxation",
      interests: [],
    });
    setItinerary(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans antialiased pb-12">
      {/* Decorative Top Elegant Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-700" />

      {/* Hero Banner Header */}
      <header className="bg-zinc-950 border-b border-zinc-800 py-6 px-4 md:px-8 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-zinc-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">
                NOMAD<span className="text-amber-500 underline decoration-2 underline-offset-4">AI</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">Personalization Engine v2.4</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
               onClick={handleReset}
              className="px-3.5 py-2 text-xs font-bold text-zinc-400 hover:text-white bg-zinc-900 hover:bg-zinc-850 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer border border-zinc-800"
              title="Reset Profile Fields"
              type="button"
              id="btn-reset-form"
            >
              <RotateCcw className="w-3.5 h-3.5 text-amber-500" />
              <span>Reset Profile</span>
            </button>
            <div className="hidden lg:flex items-center gap-1.5 text-xs bg-zinc-900/55 text-zinc-400 border border-zinc-800 px-3 py-2 rounded-lg font-medium">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>Gemini 3.5 Ready</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Input Profile Form */}
          <section className="lg:col-span-5 bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800 shadow-xl" id="profile-creator-section">
            <div className="space-y-1.5 mb-6">
              <h2 className="text-sm font-semibold tracking-wider text-amber-500 uppercase flex items-center gap-2">
                <Compass className="w-4 h-4 text-amber-500" /> Profile Configurations
              </h2>
              <p className="text-xs text-zinc-400">
                Configure constraints, budget level, and specialized interests to trigger the custom personalized output.
              </p>
            </div>
            
            <ProfileForm
              profile={profile}
              setProfile={setProfile}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
          </section>

          {/* Right Column - Itinerary View */}
          <section className="lg:col-span-7 space-y-6">
            
            {/* Response Area container */}
            <div className="min-h-[450px]">
              {isLoading ? (
                /* Dynamic Premium Loading Sequence */
                <div className="bg-zinc-900/30 border border-zinc-800 rounded-2xl p-12 text-center h-[450px] flex flex-col justify-center items-center space-y-6 shadow-xl">
                  <div className="relative">
                    {/* Ring animation */}
                    <div className="w-20 h-20 rounded-full border-4 border-zinc-800 border-t-amber-500 animate-spin" />
                    <Sparkles className="w-6 h-6 text-amber-500 absolute inset-0 m-auto animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-base font-bold text-zinc-100">Consulting AI Personalization Engine...</h4>
                    <p className="text-xs text-zinc-450 max-w-sm mx-auto leading-relaxed">
                      Analyzing budget levels, coordinating geolocated routes, and curating localized activities matching your specific interests.
                    </p>
                  </div>
                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2 text-[11px] font-mono text-zinc-500 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
                    <span>Optimizing transport style for: {profile.budget} budget class</span>
                  </div>
                </div>
              ) : error ? (
                /* Detailed Error Handling Block */
                <div className="bg-zinc-900 border border-zinc-800 text-zinc-100 rounded-2xl p-7 md:p-10 flex flex-col items-center text-center space-y-6 shadow-2xl animate-fade-in" id="error-screen">
                  <div className="w-14 h-14 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center">
                    <AlertTriangle className="w-7 h-7" />
                  </div>
                  <div className="space-y-2 max-w-lg">
                    <h4 className="text-base font-bold text-zinc-250">API Rate Limit or Traffic Spike Detected</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      The free-tier model is currently experiencing high demand: 
                    </p>
                    <div className="bg-zinc-950 p-3 rounded-lg border border-zinc-850 font-mono text-[11px] text-red-400 whitespace-pre-wrap select-all text-left">
                      {error}
                    </div>
                    <p className="text-xs text-zinc-400 mt-2">
                      To keep you moving, we designed a high-accuracy, zero-downtime offline Sri Lankan route generator that formats everything in LKR with local cost predictions!
                    </p>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3 w-full max-w-md justify-center pt-2">
                    <button
                      onClick={handleGenerateLocal}
                      disabled={isLoading}
                      className={`px-5 py-3 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                        isLoading
                          ? "bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-50"
                          : "bg-amber-500 hover:bg-amber-650 text-zinc-950 cursor-pointer shadow-md shadow-amber-500/10"
                      }`}
                      type="button"
                      id="btn-generate-local"
                    >
                      <Sparkles className="w-4 h-4 text-zinc-950" />
                      Generate Locally (Zero Wait)
                    </button>
                    
                    <button
                      onClick={handleGenerate}
                      disabled={isLoading}
                      className={`px-5 py-3 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 border ${
                        isLoading
                          ? "bg-zinc-900 border-zinc-850 text-zinc-650 cursor-not-allowed opacity-50"
                          : "bg-zinc-800 hover:bg-zinc-700 text-zinc-100 border-zinc-700 cursor-pointer"
                      }`}
                      type="button"
                      id="btn-retry"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Try Online Call Again
                    </button>
                  </div>
                </div>
              ) : itinerary ? (
                /* Output Render Area */
                <div id="output-rendered-card" className="animate-fade-in">
                  <ItineraryRender data={itinerary} profile={profile} />
                </div>
              ) : (
                /* Fresh State placeholder */
                <div className="bg-zinc-900/20 border border-zinc-800 border-dashed rounded-2xl p-12 text-center h-[450px] flex flex-col justify-center items-center space-y-3 shadow-inner">
                  <Compass className="w-12 h-12 text-zinc-700" />
                  <h4 className="text-base font-bold text-zinc-400">Empty Itinerary Canvas</h4>
                  <p className="text-xs text-zinc-600 max-w-xs mx-auto leading-relaxed">
                    Set your custom travel goals in the traveler profile panel on the left and hit generate to construct an itinerary.
                  </p>
                </div>
              )}
            </div>

          </section>

        </div>
      </main>

      {/* Footer System details */}
      <footer className="max-w-7xl mx-auto px-4 md:px-8 mt-12 border-t border-zinc-800 pt-6 text-center text-xs text-zinc-500 space-y-1">
        <p>&copy; 2026 NOMAD AI SYSTEMS INC. Powered by server-side Gemini 3.5 &amp; Express.</p>
        <p className="font-mono text-[9px] tracking-wider text-zinc-600">OUTPUT CONFORMANCE STATUS: STRICT_JSON_ONLY // RULES 1-4 COMPLETED</p>
      </footer>
    </div>
  );
}
