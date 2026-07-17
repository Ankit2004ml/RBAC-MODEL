const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (res.headersSent) {
    if (typeof next === "function") {
      return next(err);
    }
    return;
  }

  let statusCode = err?.statusCode || err?.status || 500;
  let message = err?.message || "Internal server error";

  if (err?.name === "CastError") {
    statusCode = 400;
    message = `Invalid ${err.path}: ${err.value}`;
  }

  if (err?.code === 11000) {
    statusCode = 409;
    const field = Object.keys(err.keyValue || {})[0] || "field";
    message = `${field} already exists`;
  }

  if (err?.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors || {})
      .map((item) => item.message)
      .join(", ");
  }

  return res.status(statusCode).json({
    success: false,
    message,
  });
};

module.exports = {
  errorHandler,
};