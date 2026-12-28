import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} from "./auth.service.js";
import { uploadToCloudinary } from "../../utils/cloudinaryUpload.utils.js";
import { apiResponse } from "../../utils/apiResponse.utils.js";


const isProduction = process.env.NODE_ENV === "production";

export const Register = async (req, res, next) => {
  const { fullName, email, password, department, skillLevel, phoneNumber } = req.body ?? {};
  try {
      if (!req.file) {
        throw apiError(400, "CV file is required");
      }

      const uploadResult = await uploadToCloudinary(
        req.file.buffer,
        req.file.originalname,
      );
    const user = await registerUser(
        { 
            fullName, 
            email, 
            password, 
            department,
            skillLevel,
            phoneNumber,
            cvUrl: uploadResult.secure_url 
        });

    return apiResponse(
      res,
      201,
      "User Successfully Registered",
      { user },
    );
  } catch (error) {
    next(error);
  }
};

export const Login = async (req, res, next) => {
  const { email, password } = req.body;
  try {
    const { user, token, refreshToken, refreshTokenDuration } = await loginUser(
      email,
      password,
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "strict",
      maxAge: refreshTokenDuration,
    });

    return apiResponse(
      res,
      200,
      "User has successfully logged in",
      {
      user,
      token 
      },
    );
  } catch (error) {
    next(error);
  }
};

export const refreshToken = async (req, res, next) => {
  const { refreshToken } = req.cookies;
  try {
    const {
      accessToken,
      refreshToken: newRefreshToken,
      refreshTokenDuration,
    } = await refreshAccessToken(refreshToken);

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "strict",
      maxAge: refreshTokenDuration,
    });

    return apiResponse(
      res,
      201,
      "Token has been successfully refreshed",
      { accessToken },
    );
  } catch (error) {
    next(error);
  }
};

export const Logout = async (req, res, next) => {
  const { refreshToken } = req.cookies;
  try {
    await logoutUser(refreshToken);

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "strict",
    });

    return apiResponse(
      res,
      200,
      "User has successfully logged out",
    );
  } catch (error) {
    next(error);
  }
};
