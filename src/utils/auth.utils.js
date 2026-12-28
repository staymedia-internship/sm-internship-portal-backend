import bcrypt from "bcrypt";
import crypto from "crypto";


const SALT_ROUNDS =  10;

export const generateRefreshToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

export const hashRefreshToken = (refreshToken) => {
  return crypto.createHash("sha256").update(refreshToken).digest("hex");
};

export const hashPassword = async (password) => {
  return await bcrypt.hash(password, SALT_ROUNDS);
};

export const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};
