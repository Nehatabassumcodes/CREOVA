import { AppError } from '../utils/AppError.js';

export const validateBody = (schema) => (req, _res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    const details = result.error.flatten().fieldErrors;
    return next(new AppError('Please fix the validation errors.', 400, details));
  }
  req.body = result.data;
  return next();
};
