import Project from "../models/Project.js";
import { projectSchema } from "../utils/validation.js";

export const listProjects = async (req, res, next) => {
  try {
    const { category, year } = req.query;
    const filter = {};
    if (category) filter.category = category;
    if (year) filter.year = Number(year);

    const items = await Project.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const getProject = async (req, res, next) => {
  try {
    const item = await Project.findOne({ slug: req.params.slug }).populate("servicesUsed");
    if (!item) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const createProject = async (req, res, next) => {
  try {
    const data = projectSchema.parse(req.body);
    const item = await Project.create(data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

export const updateProject = async (req, res, next) => {
  try {
    const data = projectSchema.partial().parse(req.body);
    const item = await Project.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!item) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const item = await Project.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.json({ message: "Project deleted" });
  } catch (err) {
    next(err);
  }
};
