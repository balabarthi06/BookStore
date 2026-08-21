export const requestLogger = (req, res, next) => {
  if (req.originalUrl && req.originalUrl.startsWith('/api')) {
    res.on('finish', () => {
      console.log(`[API] ${req.method} ${req.originalUrl} → ${res.statusCode}`);
    });
  }
  next();
};
