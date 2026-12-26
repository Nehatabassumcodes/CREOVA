import { User } from '../models/User.js';
import { Profile } from '../models/Profile.js';
import { AppError } from '../utils/AppError.js';
import { env } from '../config/env.js';

export const updateAccount = async (req, res, next) => {
  try {
    const { fullName } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { fullName: fullName.trim() },
      { new: true, runValidators: true }
    );
    return res.status(200).json({ status: 'success', user: user.toSafeObject() });
  } catch (err) {
    return next(err);
  }
};

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select('+password');
    if (!user || !(await user.comparePassword(currentPassword))) {
      return next(new AppError('Current password is incorrect.', 401));
    }

    user.password = newPassword;
    user.tokenVersion += 1;
    await user.save();

    return res.status(200).json({
      status: 'success',
      message: 'Password updated. Please log in again if prompted.',
    });
  } catch (err) {
    return next(err);
  }
};

export const deleteAccount = async (req, res, next) => {
  try {
    await Profile.deleteMany({ user: req.user._id });
    await User.findByIdAndDelete(req.user._id);

    res.clearCookie('creova_token', {
      httpOnly: true,
      secure: env.cookieSecure,
      sameSite: env.cookieSameSite,
      path: '/',
    });

    return res.status(200).json({
      status: 'success',
      message: 'Your account and all associated profiles have been deleted.',
    });
  } catch (err) {
    return next(err);
  }
};
