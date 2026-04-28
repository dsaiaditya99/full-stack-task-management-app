import { ValidationError, UniqueConstraintError } from 'sequelize';
import { env } from '../config/env.js';

export const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  let details = error.details;

  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Invalid or expired token';
  }

  if (error instanceof UniqueConstraintError) {
    statusCode = 409;
    message = 'A record with that value already exists';
  }

  if (error instanceof ValidationError) {
    statusCode = 400;
    message = 'Validation failed';
    details = error.errors.map((item) => item.message);
  }

  res.status(statusCode).json({
    message,
    details,
    stack: env.nodeEnv === 'development' ? error.stack : undefined
  });
};
