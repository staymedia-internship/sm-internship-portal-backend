export const apiError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;

  return error;
};
