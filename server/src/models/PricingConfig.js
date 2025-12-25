import mongoose from "mongoose";

const pricingSchema = new mongoose.Schema(
  {
    baseRates: {
      residential: { type: Number, default: 120 },
      commercial: { type: Number, default: 200 },
      renovation: { type: Number, default: 150 }
    },
    materialMultipliers: {
      standard: { type: Number, default: 1 },
      premium: { type: Number, default: 1.3 },
      luxury: { type: Number, default: 1.6 }
    },
    timelineMultipliers: {
      flexible: { type: Number, default: 1 },
      normal: { type: Number, default: 1.1 },
      urgent: { type: Number, default: 1.25 }
    },
    contingencyPercent: { type: Number, default: 10 }
  },
  { timestamps: true }
);

export default mongoose.model("PricingConfig", pricingSchema);
