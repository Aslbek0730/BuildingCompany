import app from "./app.js";
import env from "./config/env.js";
import { connectDb } from "./config/db.js";

const start = async () => {
  try {
    await connectDb();
    app.listen(env.port, () => {
      console.log(`Server running on port ${env.port}`);
    });
  } catch (err) {
    console.error("Failed to start server", err);
    process.exit(1);
  }
};

start();
