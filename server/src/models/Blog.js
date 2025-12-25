import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    excerpt: { type: String },
    content: { type: String, required: true },
    coverImage: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
