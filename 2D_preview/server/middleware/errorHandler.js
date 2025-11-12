const errorHandler = (err, req, res, next) => {
  console.error("Error:", err.message);
  console.error("Stack:", err.stack);

  // Default error response
  let error = {
    success: false,
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An internal server error occurred",
    },
    timestamp: new Date().toISOString(),
  };

  // Mongoose validation error
  if (err.name === "ValidationError") {
    error.error.code = "VALIDATION_ERROR";
    error.error.message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    error.error.code = "DUPLICATE_ERROR";
    error.error.message = "Resource already exists";
  }

  // Mongoose cast error
  if (err.name === "CastError") {
    error.error.code = "INVALID_ID";
    error.error.message = "Invalid resource ID";
  }

  // Custom API errors
  if (err.isOperational) {
    error.error.code = err.code || "API_ERROR";
    error.error.message = err.message;
  }

  res.status(err.statusCode || 500).json(error);
};

module.exports = errorHandler;
