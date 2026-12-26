import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { sendPasswordResetEmail } from '../utils/email.js';

const AUTH_COOKIE = 'creova_token';

const signAndSetCookie = (res, user, rememberMe = false) => {
  const expiresIn = rememberMe ? '30d' : env.jwtExpiresIn;
  const maxAgeMs = rememberMe
    ? 30 * 24 * 60 * 60 * 1000
    : 7 * 24 * 60 * 60 * 1000;

  const token = jwt.sign(
    { sub: user._id.toString(), tv: user.tokenVersion },
    env.jwtSecret,
    { expiresIn }
  );

  res.cookie(AUTH_COOKIE, token, {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    maxAge: maxAgeMs,
    path: '/',
  });
};

export const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return next(new AppError('An account with this email already exists.', 409));
    }

    const user = await User.create({
      fullName: fullName.trim(),
      email: normalizedEmail,
      password,
      acceptedTermsAt: new Date(),
    });

    signAndSetCookie(res, user, false);
    return res.status(201).json({
      status: 'success',
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password, rememberMe } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    const user = await User.findOne({ email: normalizedEmail }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return next(new AppError('Invalid email or password.', 401));
    }

    signAndSetCookie(res, user, Boolean(rememberMe));
    return res.status(200).json({
      status: 'success',
      user: user.toSafeObject(),
    });
  } catch (err) {
    return next(err);
  }
};

export const logout = async (req, res, next) => {
  try {
    if (req.cookies?.[AUTH_COOKIE]) {
      try {
        const decoded = jwt.verify(req.cookies[AUTH_COOKIE], env.jwtSecret);
        await User.findByIdAndUpdate(decoded.sub, { $inc: { tokenVersion: 1 } });
      } catch {
        // Token already expired; still clear cookie
      }
    }

    res.clearCookie(AUTH_COOKIE, {
      httpOnly: true,
      secure: env.cookieSecure,
      sameSite: env.cookieSameSite,
      path: '/',
    });

    return res.status(200).json({
      status: 'success',
      message: 'Logged out successfully.',
    });
  } catch (err) {
    return next(err);
  }
};

export const getMe = (req, res) => {
  return res.status(200).json({
    status: 'success',
    user: req.user.toSafeObject(),
  });
};

export const forgotPassword = async (req, res, next) => {
  try {
    const normalizedEmail = req.body.email.toLowerCase().trim();
    const user = await User.findOne({ email: normalizedEmail });

    if (user) {
      const rawToken = user.createPasswordResetToken();
      await user.save({ validateBeforeSave: false });

      const resetUrl = `${env.clientUrl}/reset-password/${rawToken}`;
      await sendPasswordResetEmail({
        to: user.email,
        fullName: user.fullName,
        resetUrl,
      });
    }

    return res.status(200).json({
      status: 'success',
      message:
        'If an account exists for that email, a password reset link has been sent.',
    });
  } catch (err) {
    return next(err);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      passwordResetTokenHash: tokenHash,
      passwordResetExpires: { $gt: new Date() },
    }).select('+passwordResetTokenHash +passwordResetExpires');

    if (!user) {
      return next(
        new AppError('This reset link is invalid or has expired.', 400)
      );
    }

    user.password = password;
    user.passwordResetTokenHash = undefined;
    user.passwordResetExpires = undefined;
    user.tokenVersion += 1;
    await user.save();

    return res.status(200).json({
      status: 'success',
      message: 'Your password has been reset. You can now log in.',
    });
  } catch (err) {
    return next(err);
  }
};
