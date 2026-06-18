export type BudgetTier = "backpacker" | "mid-range" | "luxury";
export type TravelStyle = "adventure" | "relaxation" | "cultural exploration" | "family-friendly";

export interface TravelProfile {
  destination: string;
  duration: number; // in days
  budget: BudgetTier;
  travel_style: TravelStyle;
  interests: string[];
}

export interface ItineraryDay {
  day: string;
  location: string;
  activities: string[];
}

export interface Recommendations {
  accommodations_style: string;
  transport_style: string;
}

export interface PricePrediction {
  estimated_accommodation_total_lkr: number;
  estimated_transport_total_lkr: number;
  estimated_food_activities_total_lkr: number;
  estimated_unforeseen_buffer_lkr: number;
  estimated_total_cost_lkr: number;
  price_prediction_explanation: string;
}

export interface ItineraryResponse {
  user_summary: string;
  recommendations: Recommendations;
  itinerary: ItineraryDay[];
  price_prediction: PricePrediction;
}
