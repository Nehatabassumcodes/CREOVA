import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { User } from '../models/User.js';

export const requireAuth = async (req, _res, next) => {
  const token = req.cookies?.creova_token;
  if (!token) {
    return next(new AppError('Authentication required. Please log in.', 401));
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.sub);
    if (!user || user.tokenVersion !== decoded.tv) {
      return next(new AppError('Session expired. Please log in again.', 401));
    }
    req.user = user;
    return next();
  } catch {
    return next(new AppError('Invalid or expired session. Please log in again.', 401));
  }
};
