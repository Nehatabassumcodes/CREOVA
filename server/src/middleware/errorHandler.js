import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';

export const notFoundHandler = (req, _res, next) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

export const globalErrorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const payload = {
    status: err.status || 'error',
    message: err.message || 'Internal Server Error',
  };

  if (err.details) payload.details = err.details;
  if (env.nodeEnv === 'development') payload.stack = err.stack;

  res.status(statusCode).json(payload);
};
