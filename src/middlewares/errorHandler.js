
export const notFound = (req, res, _next) => {
  res.status(404).json({ error: "NOT_FOUND", path: req.originalUrl });
};

export const errorHandler = (err, _req, res, _next) => {
  console.error(err);
  // CastError de Mongoose (ObjectId inválido)
  if (err?.name === "CastError") {
    return res.status(400).json({ error: "INVALID_ID", message: err.message });
  }
  res
    .status(err.status || 500)
    .json({ error: err.code || "SERVER_ERROR", message: err.message });
};
