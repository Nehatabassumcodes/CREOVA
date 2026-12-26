import { Profile } from '../models/Profile.js';
import { AppError } from '../utils/AppError.js';
import { generateProfileHtml } from '../utils/generateProfileHtml.js';

const ALLOWED_PROFILE_FIELDS = [
  'template',
  'status',
  'visibility',
  'fullName',
  'professionalTitle',
  'photoUrl',
  'location',
  'shortBio',
  'aboutMe',
  'interests',
  'personalIntro',
  'education',
  'skills',
  'projects',
  'experience',
  'certifications',
  'achievements',
  'socialLinks',
  'customization',
];

const pickAllowedFields = (source = {}) => {
  const clean = {};
  for (const field of ALLOWED_PROFILE_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(source, field) && source[field] !== undefined) {
      clean[field] = source[field];
    }
  }
  return clean;
};

const slugify = (text = '') =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'creator';

const createUniqueSlug = async (fullName) => {
  const base = slugify(fullName);
  let candidate = base;
  let suffix = 1;
  while (await Profile.exists({ slug: candidate })) {
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
  return candidate;
};

export const getPublicProfileBySlug = async (req, res, next) => {
  try {
    const slug = String(req.params.slug || '').toLowerCase().trim();
    const profile = await Profile.findOneAndUpdate(
      { slug, status: 'published', visibility: 'public' },
      { $inc: { viewsCount: 1 } },
      { new: true }
    ).select('-user -__v');

    if (!profile) {
      return next(new AppError('Public profile not found.', 404));
    }

    return res.status(200).json({ status: 'success', profile });
  } catch (err) {
    return next(err);
  }
};

export const explorePublicProfiles = async (req, res, next) => {
  try {
    const {
      q = '',
      category = '',
      skill = '',
      role = '',
      page = 1,
      limit = 12,
    } = req.query;

    const filter = { status: 'published', visibility: 'public' };

    if (category && category !== 'all') {
      filter.template = String(category).toLowerCase().trim();
    }
    if (skill) {
      filter.skills = { $regex: String(skill).trim(), $options: 'i' };
    }
    if (role) {
      filter.professionalTitle = { $regex: String(role).trim(), $options: 'i' };
    }
    if (q) {
      const rx = { $regex: String(q).trim(), $options: 'i' };
      filter.$or = [
        { fullName: rx },
        { professionalTitle: rx },
        { shortBio: rx },
        { skills: rx },
      ];
    }

    const pageNum = Math.max(1, Number(page) || 1);
    const limitNum = Math.min(24, Math.max(1, Number(limit) || 12));
    const skip = (pageNum - 1) * limitNum;

    const [profiles, total] = await Promise.all([
      Profile.find(filter)
        .select('-user -__v -generatedHtml')
        .sort({ featured: -1, updatedAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Profile.countDocuments(filter),
    ]);

    return res.status(200).json({
      status: 'success',
      profiles,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        totalPages: Math.max(1, Math.ceil(total / limitNum)),
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const getDashboardStats = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const profiles = await Profile.find({ user: userId }).select(
      'status visibility viewsCount updatedAt'
    );

    const totalProfiles = profiles.length;
    const publishedProfiles = profiles.filter((p) => p.status === 'published').length;
    const draftProfiles = profiles.filter((p) => p.status === 'draft').length;
    const totalViews = profiles.reduce((sum, p) => sum + (p.viewsCount || 0), 0);

    return res.status(200).json({
      status: 'success',
      stats: { totalProfiles, publishedProfiles, draftProfiles, totalViews },
    });
  } catch (err) {
    return next(err);
  }
};

export const createProfile = async (req, res, next) => {
  try {
    const data = pickAllowedFields(req.body);
    const slug = await createUniqueSlug(data.fullName);
    const profile = new Profile({
      ...data,
      user: req.user._id,
      slug,
    });

    profile.generatedHtml = generateProfileHtml(profile);
    await profile.save();

    return res.status(201).json({ status: 'success', profile });
  } catch (err) {
    return next(err);
  }
};

export const getMyProfiles = async (req, res, next) => {
  try {
    const profiles = await Profile.find({ user: req.user._id }).sort({
      updatedAt: -1,
    });
    return res.status(200).json({ status: 'success', profiles });
  } catch (err) {
    return next(err);
  }
};

export const getProfileById = async (req, res, next) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return next(new AppError('Profile not found.', 404));
    }
    if (profile.user.toString() !== req.user._id.toString()) {
      return next(new AppError('You do not have permission to view this profile.', 403));
    }
    return res.status(200).json({ status: 'success', profile });
  } catch (err) {
    return next(err);
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return next(new AppError('Profile not found.', 404));
    }
    if (profile.user.toString() !== req.user._id.toString()) {
      return next(new AppError('You do not have permission to edit this profile.', 403));
    }

    const updates = pickAllowedFields(req.body);
    Object.assign(profile, updates);
    profile.generatedHtml = generateProfileHtml(profile);
    await profile.save();

    return res.status(200).json({ status: 'success', profile });
  } catch (err) {
    return next(err);
  }
};

export const deleteProfile = async (req, res, next) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return next(new AppError('Profile not found.', 404));
    }
    if (profile.user.toString() !== req.user._id.toString()) {
      return next(new AppError('You do not have permission to delete this profile.', 403));
    }

    await profile.deleteOne();
    return res.status(200).json({
      status: 'success',
      message: 'Profile deleted successfully.',
    });
  } catch (err) {
    return next(err);
  }
};

export const saveDraft = async (req, res, next) => {
  try {
    const { profileId } = req.body;
    const data = pickAllowedFields(req.body);

    if (profileId) {
      const existing = await Profile.findById(profileId);
      if (!existing) {
        return next(new AppError('Draft profile not found.', 404));
      }
      if (existing.user.toString() !== req.user._id.toString()) {
        return next(new AppError('You do not have permission to edit this draft.', 403));
      }

      Object.assign(existing, data, { status: 'draft' });
      existing.generatedHtml = generateProfileHtml(existing);
      await existing.save();
      return res.status(200).json({ status: 'success', profile: existing });
    }

    const safeName = data.fullName || req.user.fullName || 'Creator';
    const slug = await createUniqueSlug(safeName);
    const draft = new Profile({
      ...data,
      fullName: safeName,
      user: req.user._id,
      slug,
      status: 'draft',
    });
    draft.generatedHtml = generateProfileHtml(draft);
    await draft.save();

    return res.status(201).json({ status: 'success', profile: draft });
  } catch (err) {
    return next(err);
  }
};

export const generateProfileHtmlEndpoint = async (req, res, next) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) {
      return next(new AppError('Profile not found.', 404));
    }
    if (profile.user.toString() !== req.user._id.toString()) {
      return next(new AppError('Forbidden.', 403));
    }

    const html = generateProfileHtml(profile);
    profile.generatedHtml = html;
    await profile.save();

    return res.status(200).json({
      status: 'success',
      html,
      slug: profile.slug,
    });
  } catch (err) {
    return next(err);
  }
};
