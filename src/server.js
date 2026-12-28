import "dotenv/config";
import dns from "node:dns";
import { connectDB } from "./config/db.js";
import mongoose from "mongoose";
import app from "./app.js";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error starting the server:", error.message);
  }
};

startServer();
