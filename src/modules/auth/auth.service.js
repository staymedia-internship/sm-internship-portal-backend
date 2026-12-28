import User from "../../models/User.js";
import InternProfile from "../../models/InternProfile.js";
import RefreshToken from "../../models/RefreshToken.js";
import {
  comparePassword,
  hashPassword,
  generateRefreshToken,
  hashRefreshToken,
} from "../../utils/auth.utils.js";
import {
  generateToken,
  refreshTokenDuration,
  getExpiryTime,
} from "../../utils/token.utils.js";
import { apiError } from "../../utils/appError.utils.js";



export const registerUser = async ({ fullName, email, password, department, skillLevel, phoneNumber, cvUrl }) => {
  const existingUser = await User.findOne({ email }).lean();

  if (existingUser) {
    throw apiError(409, "Email is already registered");
  };

  const hashedPassword = await hashPassword(password);


    const user = await User.create({
      fullName,
      email,
      password: hashedPassword,
      role: "intern"
    });

    try{
      const profile = await InternProfile.create({
        userId: user._id,
        department,
        skillLevel,
        phoneNumber,
        cvUrl,
        status: "Registered"
      });

      return {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profile: {
          id: profile._id,
          internId: profile.internId,
          department: profile.department,
          skillLevel: profile.skillLevel,
          phoneNumber: profile.phoneNumber,
          cvUrl: profile.cvUrl,
          status: profile.status
        },
        createdAt: user.createdAt,
      };
    }catch(error) {
      await User.findByIdAndDelete(user._id);
      throw error;
    } 
}; 


export const loginUser = async (email, password) => {
  const existingUser = await User.findOne({ email }).select("+password").lean();

  if (!existingUser) {
    throw apiError(404, "User not found");
  };

  const isPasswordValid = await comparePassword(password, existingUser.password);

  if (!isPasswordValid) {
    throw apiError(401, "Email or Password is invalid");
  };

  let profile = null;
  
  if(existingUser.role === "intern"){ 
    profile = await InternProfile.findOne({userId: existingUser._id}).select("-_v").lean()
  };


  const accessToken = generateToken(existingUser);
  const refreshToken = generateRefreshToken();
  const hashedRefreshToken = hashRefreshToken(refreshToken);
  const duration = refreshTokenDuration();

  await RefreshToken.create({
    user: existingUser._id,
    hashToken: hashedRefreshToken,
    expiresAt: getExpiryTime(),
  });

  return {
    user: {
      _id: existingUser._id,
      fullName: existingUser.fullName,
      email: existingUser.email,
      role: existingUser.role,
      ...(profile && {profile})
    },
    token: accessToken,
    refreshToken,
    refreshTokenDuration: duration,
  };
};

export const refreshAccessToken = async (refreshToken) => {
  if (!refreshToken) {
    throw apiError(401, "Refresh token is invalid");
  }

  const hashedRefreshToken = hashRefreshToken(refreshToken);

  const savedToken = await RefreshToken.findOne({
    hashToken: hashedRefreshToken,
  });

  if (!savedToken) throw apiError(401, "Refresh token is invalid");
  if (savedToken.revoked === true) throw apiError(401, "Refresh token is invalid");
  if (savedToken.expiresAt < new Date()) throw apiError(401, "Refresh token is invalid");

  const user = await User.findById(savedToken.user);

  if (!user) throw apiError(404, "Refresh token is invalid");

  const accessToken = generateToken(user);
  const newRefreshToken = generateRefreshToken();
  const hashedNewRefreshToken = hashRefreshToken(newRefreshToken);

  savedToken.revoked = true;
  await savedToken.save();

  const duration = refreshTokenDuration();

  await RefreshToken.create({
    user: user._id,
    hashToken: hashedNewRefreshToken,
    expiresAt: getExpiryTime(),
  });

  return {
    user: {
      _id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    },
    accessToken,
    refreshToken: newRefreshToken,
    refreshTokenDuration: duration,
  };
};

export const logoutUser = async (refreshToken) => {
  if (!refreshToken) return;

  const hashedRefreshToken = hashRefreshToken(refreshToken);

  await RefreshToken.findOneAndUpdate(
    { hashToken: hashedRefreshToken },
    { revoked: true },
  );
};
