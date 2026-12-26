import { z } from 'zod';

export const MAX_PHOTO_BASE64_LENGTH = 2_800_000;
const ALLOWED_IMAGE_DATA_PREFIXES = [
  'data:image/jpeg;base64,',
  'data:image/jpg;base64,',
  'data:image/png;base64,',
  'data:image/webp;base64,',
];

export const isSafePhotoUrl = (value = '') => {
  const trimmed = String(value).trim();
  if (!trimmed) return true;
  if (/^data:image\/svg\+xml/i.test(trimmed)) return false;
  if (ALLOWED_IMAGE_DATA_PREFIXES.some((p) => trimmed.toLowerCase().startsWith(p))) {
    return trimmed.length <= MAX_PHOTO_BASE64_LENGTH;
  }
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return trimmed.length <= 2048;
  }
  return false;
};

export const optionalUrlSchema = z
  .string()
  .trim()
  .refine(
    (v) => !v || v.startsWith('https://') || v.startsWith('http://'),
    'Must start with http:// or https://'
  )
  .optional()
  .default('');

export const safePhotoSchema = z
  .string()
  .trim()
  .refine(
    isSafePhotoUrl,
    'Photo must be a valid HTTPS/HTTP URL or a JPG, PNG, or WebP Base64 image under 2MB (SVG is not allowed).'
  )
  .optional()
  .default('');

const hexColorSchema = z
  .string()
  .trim()
  .regex(/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/, 'Invalid hex color')
  .or(z.literal(''));

export const customizationSchema = z
  .object({
    themeId: z
      .enum([
        'dreamy-lavender',
        'cotton-candy',
        'midnight-galaxy',
        'soft-minimal',
        'peach-bloom',
        'ocean-breeze',
        'neon-creator',
        'professional-ivory',
        'pastel-universe',
        'modern-gradient',
      ])
      .optional(),
    layout: z.enum(['centered', 'split', 'minimal', 'floating']).optional(),
    cardBackground: hexColorSchema.optional(),
    accentColor: hexColorSchema.optional(),
    textColor: hexColorSchema.optional(),
    fontFamily: z
      .enum(['Plus Jakarta Sans', 'Inter', 'Georgia', 'Space Grotesk'])
      .optional(),
    borderRadius: z.enum(['md', 'xl', '2xl', '3xl']).optional(),
    shadowIntensity: z.enum(['none', 'soft', 'glass', 'glow']).optional(),
    decoration: z.enum(['none', 'orbs', 'mesh', 'sparkles']).optional(),
    socialStyle: z.enum(['pills', 'icons', 'outline']).optional(),
    avatar: z
      .object({
        mode: z.enum(['initials', 'upload', 'preset', 'abstract']).optional(),
        presetId: z.string().trim().max(32).optional(),
        bgColor: hexColorSchema.optional(),
        shape: z.enum(['circle', 'squircle', 'rounded']).optional(),
      })
      .strict()
      .optional(),
  })
  .strict();

const templateEnum = z.enum([
  'minimal',
  'creative',
  'professional',
  'developer',
  'designer',
  'student',
  'freelancer',
  'dreamy-pastel',
]);

export const profileCreateSchema = z
  .object({
    template: templateEnum.optional().default('dreamy-pastel'),
    status: z.enum(['draft', 'published']).optional().default('published'),
    visibility: z.enum(['public', 'private']).optional().default('public'),
    fullName: z.string().trim().min(2, 'Full name is required').max(100),
    professionalTitle: z.string().trim().max(120).optional().default(''),
    photoUrl: safePhotoSchema,
    location: z.string().trim().max(100).optional().default(''),
    shortBio: z.string().trim().max(300).optional().default(''),
    aboutMe: z.string().trim().max(1500).optional().default(''),
    interests: z.array(z.string().trim().max(60)).max(25).optional().default([]),
    personalIntro: z.string().trim().max(500).optional().default(''),
    education: z
      .array(
        z.object({
          institution: z.string().trim().max(160).optional().default(''),
          degree: z.string().trim().max(160).optional().default(''),
          graduationYear: z.string().trim().max(20).optional().default(''),
        })
      )
      .max(15)
      .optional()
      .default([]),
    skills: z.array(z.string().trim().max(60)).max(40).optional().default([]),
    projects: z
      .array(
        z.object({
          name: z.string().trim().max(120).optional().default(''),
          description: z.string().trim().max(500).optional().default(''),
          link: optionalUrlSchema,
        })
      )
      .max(20)
      .optional()
      .default([]),
    experience: z
      .array(
        z.object({
          role: z.string().trim().max(120).optional().default(''),
          company: z.string().trim().max(120).optional().default(''),
          duration: z.string().trim().max(60).optional().default(''),
          summary: z.string().trim().max(500).optional().default(''),
        })
      )
      .max(20)
      .optional()
      .default([]),
    certifications: z.array(z.string().trim().max(160)).max(25).optional().default([]),
    achievements: z.array(z.string().trim().max(200)).max(25).optional().default([]),
    socialLinks: z
      .object({
        email: z.string().trim().email('Invalid email').or(z.literal('')).optional().default(''),
        linkedin: optionalUrlSchema,
        github: optionalUrlSchema,
        portfolio: optionalUrlSchema,
        instagram: optionalUrlSchema,
        other: optionalUrlSchema,
      })
      .optional()
      .default({}),
    customization: customizationSchema.optional(),
  })
  .strict();

export const profileDraftSchema = profileCreateSchema
  .extend({
    profileId: z.string().trim().min(1).optional().nullable(),
    fullName: z.string().trim().max(100).optional().default(''),
  })
  .strict();

export const profileUpdateSchema = profileCreateSchema.partial().strict();
