import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

// מתחברת למסד הנתונים MongoDB
const connectDB = async (): Promise<void> => {
  try {
    const mongoURI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/SchoolTrip";
    await mongoose.connect(mongoURI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
};

export default connectDB;
