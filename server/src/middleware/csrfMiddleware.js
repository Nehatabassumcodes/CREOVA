import crypto from 'crypto';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

const CSRF_COOKIE = 'creova_csrf';
const CSRF_HEADER = 'x-csrf-token';

export const issueCsrfToken = (_req, res) => {
  const token = crypto.randomBytes(24).toString('hex');
  res.cookie(CSRF_COOKIE, token, {
    httpOnly: false,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    path: '/',
  });
  return res.status(200).json({ csrfToken: token });
};

export const verifyCsrf = (req, _res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();

  const cookieToken = req.cookies?.[CSRF_COOKIE];
  const headerToken = req.headers[CSRF_HEADER];

  if (!cookieToken || !headerToken || cookieToken !== headerToken) {
    return next(
      new AppError('Invalid or missing CSRF token. Refresh and try again.', 403)
    );
  }
  return next();
};
