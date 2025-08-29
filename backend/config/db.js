import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://mahubeats123:maham54321@ifix.1myex98.mongodb.net/ecomraceDB?retryWrites=true&w=majority&appName=Ifix"
    );
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
  }
};
