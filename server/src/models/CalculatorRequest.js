import mongoose from "mongoose";

const calcSchema = new mongoose.Schema(
  {
    projectType: { type: String, required: true },
    size: { type: Number, required: true },
    materials: { type: String, required: true },
    timeline: { type: String, required: true },
    estimateTotal: { type: Number, required: true },
    breakdown: { type: Object, required: true },
    customer: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String }
    },
    status: {
      type: String,
      enum: ["new", "in-progress", "done"],
      default: "new",
      index: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("CalculatorRequest", calcSchema);
