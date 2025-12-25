import mongoose from "mongoose";
import env from "../config/env.js";
import User from "../models/User.js";
import { hashPassword } from "../utils/auth.js";

const email = process.argv[2];
const password = process.argv[3];

if (!email || !password) {
  console.error("Usage: node src/scripts/seedAdmin.js email password");
  process.exit(1);
}

const run = async () => {
  await mongoose.connect(env.mongoUri);

  const existing = await User.findOne({ email });
  if (existing) {
    console.log("User already exists");
    process.exit(0);
  }

  const passwordHash = await hashPassword(password);
  await User.create({ email, passwordHash, role: "admin" });
  console.log("Admin user created");
  process.exit(0);
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
