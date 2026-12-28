import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import User from "../models/User.js";

const SALT_ROUNDS = 10;

async function seedAdmin() {
  const url = process.env.MONGODB_URL;
  if (!url) throw new Error("Missing Url");

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  const fullName = process.env.ADMIN_NAME;

  if (!email || !password) throw new Error("Set Admin Email and Password");

  await mongoose.connect(url);
  try{ 
    const existing = await User.findOne({ email }).lean();
  if (existing) {
    console.log(
      existing.role === "admin"
        ? `Admin already exists: ${email}`
        : `${email} exist but not an admin`,
    );
  } else {
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "admin",
    });
    console.log(`Seeded admin user: ${email}`);
  }
  }finally{
    await mongoose.disconnect();
  }
};

seedAdmin().catch((errr) => {
  console.error("Seed failed: ", errr);
  process.exit(1);
});
