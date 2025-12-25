export const notFoundHandler = (req, res, next) => {
  res.status(404).json({ message: "Route not found" });
};

export const errorHandler = (err, req, res, next) => {
  if (err.name === "ZodError") {
    return res.status(400).json({
      message: "Validation error",
      issues: err.issues
    });
  }

  const status = err.statusCode || 500;
  const message = err.message || "Server error";
  return res.status(status).json({ message });
};
