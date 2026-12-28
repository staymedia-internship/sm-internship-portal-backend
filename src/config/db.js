import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    console.log(..."connecting to MongDB");
   const url = process.env.MONGODB_URL

    await mongoose.connect(url);
    console.log("Connected to MongoDB");

  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
