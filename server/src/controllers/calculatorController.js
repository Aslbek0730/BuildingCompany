import CalculatorRequest from "../models/CalculatorRequest.js";
import PricingConfig from "../models/PricingConfig.js";
import { calculatorSchema, pricingSchema } from "../utils/validation.js";
import { sendMail } from "../services/emailService.js";

const getPricingConfig = async () => {
  let config = await PricingConfig.findOne();
  if (!config) {
    config = await PricingConfig.create({});
  }
  return config;
};

const calculateEstimate = (config, payload) => {
  const baseRate = config.baseRates[payload.projectType] || config.baseRates.residential;
  const materialMultiplier = config.materialMultipliers[payload.materials] || 1;
  const timelineMultiplier = config.timelineMultipliers[payload.timeline] || 1;
  const base = payload.size * baseRate * materialMultiplier * timelineMultiplier;
  const contingency = (base * config.contingencyPercent) / 100;
  const total = Math.round(base + contingency);

  return {
    total,
    breakdown: {
      base: Math.round(base),
      contingency: Math.round(contingency)
    }
  };
};

export const estimate = async (req, res, next) => {
  try {
    const payload = calculatorSchema.parse(req.body);
    const config = await getPricingConfig();
    const result = calculateEstimate(config, payload);

    const item = await CalculatorRequest.create({
      projectType: payload.projectType,
      size: payload.size,
      materials: payload.materials,
      timeline: payload.timeline,
      estimateTotal: result.total,
      breakdown: result.breakdown,
      customer: payload.customer
    });

    await sendMail({
      to: process.env.NOTIFY_EMAIL || process.env.SMTP_USER,
      subject: "New calculator request",
      html: `<p>New estimate request from ${item.customer.name} (${item.customer.email})</p>`
    });

    res.status(201).json({
      estimateTotal: item.estimateTotal,
      breakdown: item.breakdown
    });
  } catch (err) {
    next(err);
  }
};

export const listCalculatorRequests = async (req, res, next) => {
  try {
    const items = await CalculatorRequest.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
};

export const updateCalculatorStatus = async (req, res, next) => {
  try {
    const allowed = ["new", "in-progress", "done"];
    if (!allowed.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    const item = await CalculatorRequest.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!item) {
      return res.status(404).json({ message: "Calculator request not found" });
    }
    res.json(item);
  } catch (err) {
    next(err);
  }
};

export const getPricing = async (req, res, next) => {
  try {
    const config = await getPricingConfig();
    res.json(config);
  } catch (err) {
    next(err);
  }
};

export const updatePricing = async (req, res, next) => {
  try {
    const payload = pricingSchema.parse(req.body);
    const config = await getPricingConfig();
    config.set(payload);
    await config.save();
    res.json(config);
  } catch (err) {
    next(err);
  }
};
