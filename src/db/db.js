import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const db = await mongoose.connect(process.env.MONGO_DB_URI, {
      dbName: process.env.MONGO_DB_NAME,
    });
    console.log(
      "✔ Database is connected to",
      db.connection.host,
      db.connection.name
    );
  } catch (error) {
    console.log("❌ Error connecting to database:", error.message);
    process.exit(1);
  }
};
