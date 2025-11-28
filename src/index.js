import dotenv from "dotenv";
dotenv.config();

import { app } from "./app.js";
import { connectDB } from "./db/db.js";

const PORT = process.env.PORT || 8000;

try {
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`🚀 Server running on port ${PORT}`);
      });
    })
    .catch((error) => {
      console.error("❌ Database connection failed:", error.message);
    });
} catch (error) {
  console.error("❌ Server failed to start:", error.message);
}
