export const sendSuccess = (res, statusCode, message, data) =>
  res.status(statusCode).json({
    success: true,
    message,
    ...(data !== undefined ? { data } : {}),
  });

export const sendError = (res, statusCode, message, extra = {}) =>
  res.status(statusCode).json({
    success: false,
    message,
    ...extra,
  });
