export function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  const status = error.status || 500;
  console.error(error);
  res.status(status).json({
    message: status === 500 ? "Something went wrong on the server" : error.message,
    ...(process.env.NODE_ENV === "development" ? { detail: error.message } : {}),
  });
}
