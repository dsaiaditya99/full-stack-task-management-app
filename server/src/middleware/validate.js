import { AppError } from '../utils/AppError.js';

export const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    throw new AppError(
      'Validation failed',
      400,
      error.details.map((detail) => detail.message)
    );
  }

  req.body = value;
  next();
};
