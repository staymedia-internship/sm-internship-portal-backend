import { apiError } from "../utils/appError.js";

export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return next(
        apiError(
          403,
          "Forbidden: You do not have permission to access this resource",
        ),
      );
    }
    next();
  };
};
