import Service from "../models/Service.js";
import { serviceSchema } from "../utils/validation.js";

export const listServices = async (req, res, next) => {
  try {
    const items = await Service.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const getService = async (req, res, next) => {
  try {
    const item = await Service.findOne({ slug: req.params.slug });
    if (!item) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const createService = async (req, res, next) => {
  try {
    const data = serviceSchema.parse(req.body);
    const item = await Service.create(data);
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
};

export const updateService = async (req, res, next) => {
  try {
    const data = serviceSchema.partial().parse(req.body);
    const item = await Service.findByIdAndUpdate(req.params.id, data, { new: true });
    if (!item) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const deleteService = async (req, res, next) => {
  try {
    const item = await Service.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ message: "Service not found" });
    }
    res.json({ message: "Service deleted" });
  } catch (err) {
    next(err);
  }
};
