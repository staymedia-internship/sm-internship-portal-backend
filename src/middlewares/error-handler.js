export const errorHandler = (err, req, res, next) => {
  if (err.name === "ZodError") {
    const errors = {};

    for (const issue of err.issues) {
      errors[issue.path[0]] = issue.message;
    }

    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors,
    });
  };

  
  const statusCode = err.statusCode || err.status || 500;
  const message = statusCode === 500 ? "Internal server error" : err.message;

  if (statusCode === 500) {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};
