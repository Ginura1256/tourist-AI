import { ItineraryResponse, TravelProfile } from "../types";
import { Compass, Calendar, MapPin, Activity, Home, Car, AlertCircle, Sparkles, CheckCircle, Coins } from "lucide-react";

interface ItineraryRenderProps {
  data: ItineraryResponse;
  profile: TravelProfile;
}

export default function ItineraryRender({ data, profile }: ItineraryRenderProps) {
  if (!data) return null;

  const formatLKR = (amount: number) => {
    return "Rs. " + amount.toLocaleString("en-US");
  };

  return (
    <div className="space-y-8 animate-fade-in" id="itinerary-result-view">
      {/* Overview Banner */}
      <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 text-white relative overflow-hidden shadow-lg">
        {/* Decorative ambient color ring */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl -ml-24 -mb-24 pointer-events-none" />

        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[10px] font-bold uppercase tracking-widest bg-amber-500 px-3 py-1 rounded-full text-zinc-950 shadow-md flex items-center gap-1.5 font-mono">
              <Sparkles className="w-3 h-3 text-zinc-950" /> Personalized Match
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-950 border border-zinc-800 px-3 py-1 rounded-full text-zinc-400 font-mono">
              {profile.duration} Days
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-950 border border-zinc-800 px-3 py-1 rounded-full text-zinc-400 capitalize font-mono">
              {profile.budget} Budget
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest bg-zinc-950 border border-zinc-800 px-3 py-1 rounded-full text-zinc-400 capitalize font-mono">
              {profile.travel_style}
            </span>
          </div>

          <h3 className="text-xl font-bold tracking-tight text-zinc-100 leading-snug">
            Route Envisioned for: <span className="text-amber-500">{profile.destination}</span>
          </h3>

          <p className="text-xs text-zinc-400 font-medium leading-relaxed max-w-3xl italic">
            "{data.user_summary}"
          </p>
        </div>
      </div>

      {/* 2026 Sri Lankan Rupee Price Predictions Bento Grid */}
      {data.price_prediction && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 md:p-6 space-y-5 shadow-xl relative overflow-hidden" id="price-prediction-panel">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-2xl -mr-12 -mt-12 pointer-events-none" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-805 border-zinc-800/80 pb-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-amber-505 text-amber-500 uppercase tracking-[0.15em] font-mono flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-amber-500" /> LOCAL PRICING PREDICTION ENGINE
              </span>
              <h4 className="text-base font-bold text-zinc-200">
                Projected Budget Breakdown (LKR / Sri Lankan Rupees)
              </h4>
            </div>
            <div className="bg-zinc-950 border border-zinc-850 px-4 py-2.5 rounded-xl flex items-baseline gap-2.5 shrink-0 shadow-inner">
              <span className="text-[10px] text-zinc-500 font-mono font-bold uppercase tracking-wider">Estimated Total</span>
              <span className="text-xl font-extrabold text-amber-500 font-mono tracking-tight">
                {formatLKR(data.price_prediction.estimated_total_cost_lkr)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/50 hover:border-zinc-700/80 transition-all">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block font-mono">Stays / Accommodation</span>
              <span className="text-base font-extrabold text-zinc-150 block mt-1.5 font-mono">
                {formatLKR(data.price_prediction.estimated_accommodation_total_lkr)}
              </span>
              <span className="text-[10px] text-zinc-550 block mt-1">Hostels / stays overall budget</span>
            </div>

            <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/50 hover:border-zinc-700/80 transition-all">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block font-mono">Commutes / Transport</span>
              <span className="text-base font-extrabold text-zinc-150 block mt-1.5 font-mono">
                {formatLKR(data.price_prediction.estimated_transport_total_lkr)}
              </span>
              <span className="text-[10px] text-zinc-550 block mt-1">Trains, hires, and rides fares</span>
            </div>

            <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/50 hover:border-zinc-700/80 transition-all">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block font-mono">Food & Daily Tickets</span>
              <span className="text-base font-extrabold text-zinc-150 block mt-1.5 font-mono">
                {formatLKR(data.price_prediction.estimated_food_activities_total_lkr)}
              </span>
              <span className="text-[10px] text-zinc-550 block mt-1">Safaris, dine-outs, and tickets</span>
            </div>

            <div className="bg-zinc-950/40 p-4 rounded-xl border border-zinc-800/50 hover:border-zinc-700/80 transition-all">
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block font-mono">Contingency Buffer</span>
              <span className="text-base font-extrabold text-zinc-150 block mt-1.5 font-mono">
                {formatLKR(data.price_prediction.estimated_unforeseen_buffer_lkr)}
              </span>
              <span className="text-[10px] text-zinc-550 block mt-1">~12% local reserve cushion</span>
            </div>
          </div>

          <p className="text-xs text-zinc-400 bg-zinc-950/30 border border-zinc-850 p-3.5 rounded-xl leading-relaxed italic">
            "{data.price_prediction.price_prediction_explanation}"
          </p>
        </div>
      )}

      {/* Constraints Alignment Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Accommodation style Card */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 flex gap-4 shadow-md" id="recommendation-accommodation">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0 self-center border border-amber-500/20">
            <Home className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest block font-mono">
              Accommodations Style ({profile.budget})
            </span>
            <h4 className="text-sm font-bold text-zinc-250 mt-1">
              {data.recommendations?.accommodations_style || "Tailored stay option"}
            </h4>
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
              Handpicked to match your exact requested budget tier parameters.
            </p>
          </div>
        </div>

        {/* Transport style Card */}
        <div className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 flex gap-4 shadow-md" id="recommendation-transport">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 self-center border border-blue-500/20">
            <Car className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[9px] font-bold text-blue-400 uppercase tracking-widest block font-mono">
              Recommended Logistics
            </span>
            <h4 className="text-sm font-bold text-zinc-250 mt-1">
              {data.recommendations?.transport_style || "Tailored commute guide"}
            </h4>
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
              Geographically optimized routes aligned to your transport rules.
            </p>
          </div>
        </div>
      </div>

      {/* Main Timeline Section */}
      <div className="space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-amber-500" /> Day-by-Day Timeline
        </h3>

        <div className="relative pl-6 border-l border-zinc-800 space-y-8 py-2 ml-3">
          {data.itinerary?.map((item, index) => (
            <div key={index} className="relative space-y-3" id={`itinerary-day-${item.day.replace(" ", "-")}`}>
              {/* Timeline dot */}
              <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-amber-500 bg-zinc-950">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
              </span>

              {/* Day title and location line */}
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-[10px] font-bold font-mono text-amber-500 uppercase tracking-wider bg-zinc-900 border border-zinc-850 px-2.5 py-0.5 rounded-md">
                  {item.day}
                </span>
                <span className="text-sm font-bold text-zinc-200 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-red-400" /> {item.location}
                </span>
              </div>

              {/* Activities */}
              <div className="bg-zinc-900/40 rounded-xl border border-zinc-800/80 p-4.5 space-y-3">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block font-mono">
                  Curated Personalized Experiences
                </span>

                <ul className="space-y-3">
                  {item.activities?.map((activity, actIdx) => (
                    <li key={actIdx} className="flex items-start gap-2.5" id={`activity-day-${index}-item-${actIdx}`}>
                      <span className="mt-1 flex items-center justify-center shrink-0">
                        <CheckCircle className="w-3.5 h-3.5 text-amber-500" />
                      </span>
                      <p className="text-xs font-medium text-zinc-300 leading-relaxed">
                        {activity}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verification footer alert box */}
      <div className="p-4 rounded-xl bg-zinc-900 border border-amber-500/10 flex gap-3 text-zinc-400 text-xs shadow-md">
        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" />
        <div>
          <span className="font-bold text-zinc-250">Engine Verifications:</span>
          <p className="mt-1 leading-relaxed text-zinc-500">
            This route has been checked against realistic transport constraints based on 2026 geographic tables. Transit styles dynamically adjust: "Backpackers" see regional trains/buses, while "Luxury" accounts for personal vans and chauffeur pickups.
          </p>
        </div>
      </div>
    </div>
  );
}
