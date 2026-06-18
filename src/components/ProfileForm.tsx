import React, { useState } from "react";
import { TravelProfile, BudgetTier, TravelStyle } from "../types";
import { SAMPLE_DESTINATIONS, POPULAR_INTERESTS } from "../data";
import { Sparkles, MapPin, Calendar, DollarSign, Compass, Plus, X, ArrowRight, Lightbulb } from "lucide-react";

interface ProfileFormProps {
  profile: TravelProfile;
  setProfile: React.Dispatch<React.SetStateAction<TravelProfile>>;
  onGenerate: () => void;
  isLoading: boolean;
}

export default function ProfileForm({ profile, setProfile, onGenerate, isLoading }: ProfileFormProps) {
  const [customInterest, setCustomInterest] = useState("");

  const BUDGETS: { value: BudgetTier; label: string; desc: string; icon: string }[] = [
    { value: "backpacker", label: "Backpacker", desc: "Local transit & buses, friendly hostels, street stalls", icon: "🎒" },
    { value: "mid-range", label: "Mid-Range", desc: "Trains & hired taxis, boutique stays, family cafes", icon: "🚗" },
    { value: "luxury", label: "Luxury", desc: "Private driver hire, 5★ resorts & villas, fine dining", icon: "✨" },
  ];

  const STYLES: { value: TravelStyle; label: string; desc: string }[] = [
    { value: "adventure", label: "Adventure & Nature", desc: "Thrilling hikes, outdoor trails, and active landscapes" },
    { value: "relaxation", label: "Cozy Relaxation", desc: "Unwind, coastal vistas, wellness, and slower rhythms" },
    { value: "cultural exploration", label: "Cultural Exploration", desc: "Ancient heritage, sacred temples, museums, and historical routes" },
    { value: "family-friendly", label: "Family-Friendly", desc: "Safe transits, safe activities, and fun for all age groups" },
  ];

  const handleSelectSample = (id: string) => {
    const sample = SAMPLE_DESTINATIONS.find((d) => d.id === id);
    if (sample) {
      setProfile({
        destination: sample.name,
        duration: sample.suggestedDuration,
        budget: sample.suggestedBudget,
        travel_style: sample.suggestedStyle,
        interests: [...sample.suggestedInterests],
      });
    }
  };

  const handleToggleInterest = (interest: string) => {
    if (profile.interests.includes(interest)) {
      setProfile({
        ...profile,
        interests: profile.interests.filter((i) => i !== interest),
      });
    } else {
      setProfile({
        ...profile,
        interests: [...profile.interests, interest],
      });
    }
  };

  const handleAddCustomInterest = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customInterest.trim();
    if (clean && !profile.interests.includes(clean)) {
      setProfile({
        ...profile,
        interests: [...profile.interests, clean],
      });
      setCustomInterest("");
    }
  };

  return (
    <div className="space-y-8" id="profile-creator">
      {/* Popular Templates Header */}
      <div>
        <h3 className="text-xs font-semibold text-amber-500 uppercase tracking-widest mb-3 flex items-center gap-1.5">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" /> Pre-configured Travel Profiles
        </h3>
        <p className="text-xs text-zinc-450 mb-4 leading-relaxed">
          Instantly load a popular destination route to test the AI Personalization Engine's logical and budget constraint algorithms.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {SAMPLE_DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              onClick={() => handleSelectSample(dest.id)}
              className="group text-left p-4 rounded-xl border border-zinc-800 bg-zinc-900/60 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all cursor-pointer relative overflow-hidden"
              type="button"
              id={`sample-preset-${dest.id}`}
            >
              <div className="relative z-10">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-950 text-zinc-400 border border-zinc-800 uppercase tracking-wider">
                  {dest.country}
                </span>
                <h4 className="text-sm font-bold text-zinc-200 mt-2 group-hover:text-amber-500 transition-colors">
                  {dest.name.split(",")[0]} &amp; more
                </h4>
                <p className="text-[11px] text-zinc-500 mt-1 line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <hr className="border-zinc-800" />

      {/* Main Profile Forms */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-6">
        <div className="space-y-6">
          {/* Destination */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-450 flex items-center gap-1.5" htmlFor="destination-input">
              <MapPin className="w-4 h-4 text-amber-500" /> Destination Route
            </label>
            <input
              type="text"
              id="destination-input"
              placeholder="e.g. Colombo, Kandy, Ella, and Mirissa in Sri Lanka"
              value={profile.destination}
              onChange={(e) => setProfile({ ...profile, destination: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-zinc-800 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-zinc-950 text-zinc-150 placeholder-zinc-650 transition text-sm"
              required
            />
            <p className="text-[11px] text-zinc-505 italic text-zinc-500 leading-relaxed">
              Include multiple towns or general regions to test the geographical routing logic.
            </p>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-450 flex items-center gap-1.5" htmlFor="duration-slider">
                <Calendar className="w-4 h-4 text-amber-500" /> Duration (Days)
              </label>
              <span className="bg-zinc-950 text-amber-500 text-xs font-mono font-semibold px-2.5 py-1 rounded-md border border-zinc-800">
                {profile.duration} {profile.duration === 1 ? "day" : "days"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="range"
                id="duration-slider"
                min="1"
                max="14"
                value={profile.duration}
                onChange={(e) => setProfile({ ...profile, duration: parseInt(e.target.value) })}
                className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
            <div className="flex justify-between text-[11px] text-zinc-550 font-mono px-1">
              <span>1 Day</span>
              <span>7 Days</span>
              <span>14 Days</span>
            </div>
          </div>

          {/* Budget tier */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-450 flex items-center gap-1.5">
              <DollarSign className="w-4 h-4 text-amber-500" /> Budget Level
            </label>
            <div className="grid grid-cols-1 gap-2.5">
              {BUDGETS.map((tier) => (
                <button
                  key={tier.value}
                  type="button"
                  onClick={() => setProfile({ ...profile, budget: tier.value })}
                  className={`flex items-start text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                    profile.budget === tier.value
                      ? "border-amber-500 bg-amber-500/10 shadow-sm"
                      : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-800/20"
                  }`}
                  id={`budget-tier-${tier.value}`}
                >
                  <span className="text-xl mr-3.5 select-none">{tier.icon}</span>
                  <div>
                    <h5 className="text-sm font-bold text-zinc-100">{tier.label}</h5>
                    <p className="text-xs text-zinc-450 mt-0.5 leading-relaxed">{tier.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6 pt-4 border-t border-zinc-800/50">
          {/* Travel Style */}
          <div className="space-y-3">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-450 flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-amber-500" /> Travel Style Preference
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {STYLES.map((style) => (
                <button
                  key={style.value}
                  type="button"
                  onClick={() => setProfile({ ...profile, travel_style: style.value })}
                  className={`p-3.5 text-left rounded-xl border transition-all cursor-pointer flex flex-col justify-between h-auto ${
                    profile.travel_style === style.value
                      ? "border-amber-500 bg-amber-500/10 shadow-sm"
                      : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-800/20"
                  }`}
                  id={`travel-style-${style.value.replace(" ", "-")}`}
                >
                  <h5 className="text-sm font-bold text-zinc-150">{style.label}</h5>
                  <p className="text-[11px] text-zinc-450 mt-1 select-none leading-relaxed">
                    {style.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Interests & Specialties */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold uppercase tracking-wider text-zinc-450 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" /> Focus Interests
              </label>
              <span className="text-zinc-500 text-xs font-mono">
                {profile.interests.length} SELECTED
              </span>
            </div>

            {/* Selected tags */}
            {profile.interests.length > 0 && (
              <div className="flex flex-wrap gap-1.5 p-3 rounded-xl border border-dashed border-zinc-800 bg-zinc-950">
                {profile.interests.map((interest) => (
                  <span
                    key={interest}
                    className="inline-flex items-center gap-1 text-xs font-bold bg-amber-500 text-zinc-950 pl-2.5 pr-1.5 py-1 rounded-full shadow-md"
                  >
                    {interest}
                    <button
                      type="button"
                      onClick={() => handleToggleInterest(interest)}
                      className="hover:bg-amber-600 p-0.5 rounded-full transition-colors cursor-pointer text-zinc-950"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}

            {/* Predefined Quick-Add Tags */}
            <div className="space-y-2">
              <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                Suggested tags (Click to Add/Remove):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {POPULAR_INTERESTS.map((interest) => {
                  const isSelected = profile.interests.includes(interest);
                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleToggleInterest(interest)}
                      className={`text-xs px-2.5 py-1 rounded-lg border transition ${
                        isSelected
                          ? "bg-zinc-100 text-zinc-950 border-zinc-100 font-bold"
                          : "bg-zinc-950 text-zinc-400 border-zinc-850 hover:bg-zinc-900 hover:text-white"
                      }`}
                      id={`interest-chip-${interest.toLowerCase().replace(" ", "-")}`}
                    >
                      {isSelected ? "✓ " : ""}
                      {interest}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Custom Input */}
            <form onSubmit={handleAddCustomInterest} className="flex gap-2">
              <input
                type="text"
                placeholder="Add customized interest (e.g., Kayaking)"
                value={customInterest}
                onChange={(e) => setCustomInterest(e.target.value)}
                className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-zinc-850 focus:outline-none focus:ring-1 focus:ring-amber-500 bg-zinc-950 text-zinc-200"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 rounded-lg text-xs font-bold flex items-center gap-1 transition shadow-sm cursor-pointer border border-zinc-700"
              >
                <Plus className="w-3 h-3" /> Add
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <button
          onClick={onGenerate}
          disabled={isLoading || !profile.destination.trim()}
          className={`w-full py-4 px-6 rounded-xl font-bold tracking-wide transition-all flex items-center justify-center gap-2 group cursor-pointer text-base uppercase ${
            isLoading || !profile.destination.trim()
              ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
              : "bg-amber-500 hover:bg-amber-600 text-zinc-950 shadow-lg shadow-amber-500/10 active:scale-[0.99]"
          }`}
          id="btn-generate-itinerary"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-zinc-950" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <span>Personalizing Smart Route...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-zinc-950 group-hover:rotate-12 transition-transform" />
              <span>Generate Tailored Itinerary</span>
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
