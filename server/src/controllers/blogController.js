import Blog from "../models/Blog.js";
import { blogSchema } from "../utils/validation.js";

export const listBlog = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category ? { category } : {};
    const items = await Blog.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const getBlog = async (req, res, next) => {
  try {
    const item = await Blog.findOne({ slug: req.params.slug });
    if (!item) {
      return res.status(404).json({ message: "Blog post not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const createBlog = async (req, res, next) => {
  try {
    const data = blogSchema.parse(req.body);
    const item = await Blog.create(data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

export const updateBlog = async (req, res, next) => {
  try {
    const data = blogSchema.partial().parse(req.body);
    const item = await Blog.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!item) {
      return res.status(404).json({ message: "Blog post not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const item = await Blog.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Blog post not found" });
    }
    res.json({ message: "Blog post deleted" });
  } catch (err) {
    next(err);
  }
};
