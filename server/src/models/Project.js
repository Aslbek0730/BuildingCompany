import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    location: { type: String },
    year: { type: Number, index: true },
    summary: { type: String },
    beforeImages: [{ type: String }],
    afterImages: [{ type: String }],
    servicesUsed: [{ type: mongoose.Schema.Types.ObjectId, ref: "Service" }]
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);
