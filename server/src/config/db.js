import mongoose from "mongoose";
import env from "./env.js";

export const connectDb = async () => {
  if (!env.mongoUri) {
    throw new Error("MONGO_URI is missing");
  }

  await mongoose.connect(env.mongoUri, {
    autoIndex: env.nodeEnv !== "production"
  });

  mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
  });

  mongoose.connection.on("error", (err) => {
    console.error("MongoDB connection error", err);
  });
};
