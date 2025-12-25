import User from "../models/User.js";
import { comparePassword, hashPassword, signToken } from "../utils/auth.js";
import { createAdminSchema, loginSchema } from "../utils/validation.js";

export const login = async (req, res, next) => {
  try {
    const data = loginSchema.parse(req.body);
    const user = await User.findOne({ email: data.email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await comparePassword(data.password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = signToken({ id: user._id, role: user.role });
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    });

    res.json({
      user: { id: user._id, email: user.email, role: user.role }
    });
  } catch (err) {
    next(err);
  }
};

export const logout = async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
};

export const me = async (req, res) => {
  res.json({
    user: {
      id: req.user.id,
      role: req.user.role
    }
  });
};

export const createAdmin = async (req, res, next) => {
  try {
    const data = createAdminSchema.parse(req.body);
    const existing = await User.findOne({ email: data.email });
    if (existing) {
      return res.status(409).json({ message: "Email already in use" });
    }
    const passwordHash = await hashPassword(data.password);
    const user = await User.create({
      email: data.email,
      passwordHash,
      role: data.role || "admin"
    });

    return res.status(201).json({
      user: { id: user._id, email: user.email, role: user.role }
    });
  } catch (err) {
    next(err);
  }
};

export const listAdmins = async (req, res, next) => {
  try {
    const admins = await User.find({}, "email role createdAt").sort({ createdAt: -1 });
    res.json(admins);
  } catch (err) {
    next(err);
  }
};
