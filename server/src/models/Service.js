import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    features: [{ type: String }],
    heroImage: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Service", serviceSchema);
