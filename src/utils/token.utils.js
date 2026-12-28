import "dotenv/config";
import jwt from "jsonwebtoken";


export const generateToken = (user) => {
  const payload = {
    id: user._id,
    role: user.role,
  };

  const secret = process.env.JWT_SECRET;
  const expiresIn = Number(process.env.JWT_EXPIRES_IN) || 3600;

  if (!secret) {
    throw new Error("JWT_SECRET is not defined in the environment variables");
  }

  const token = jwt.sign(payload, secret, { expiresIn });

  return token;
};

export const refreshTokenDuration = () => {
  const days =
    Number((process.env.REFRESH_EXPIRES_IN || "14d").replace("d", "")) || 14;

  return days * 24 * 60 * 60 * 1000;
};

export const getExpiryTime = () => {
  return new Date(Date.now() + refreshTokenDuration());
};
