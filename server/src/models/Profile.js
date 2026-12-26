import mongoose from 'mongoose';

const educationSchema = new mongoose.Schema(
  {
    institution: { type: String, trim: true, default: '' },
    degree: { type: String, trim: true, default: '' },
    graduationYear: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    link: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    role: { type: String, trim: true, default: '' },
    company: { type: String, trim: true, default: '' },
    duration: { type: String, trim: true, default: '' },
    summary: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
    },
    visibility: {
      type: String,
      enum: ['public', 'private'],
      default: 'public',
    },
    template: {
      type: String,
      enum: [
        'minimal',
        'creative',
        'professional',
        'developer',
        'designer',
        'student',
        'freelancer',
        'dreamy-pastel',
      ],
      default: 'dreamy-pastel',
    },
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    professionalTitle: { type: String, trim: true, maxlength: 120, default: '' },
    photoUrl: { type: String, default: '' },
    location: { type: String, trim: true, maxlength: 100, default: '' },
    shortBio: { type: String, trim: true, maxlength: 300, default: '' },
    aboutMe: { type: String, trim: true, maxlength: 1500, default: '' },
    interests: [{ type: String, trim: true }],
    personalIntro: { type: String, trim: true, maxlength: 500, default: '' },
    education: [educationSchema],
    skills: [{ type: String, trim: true }],
    projects: [projectSchema],
    experience: [experienceSchema],
    certifications: [{ type: String, trim: true }],
    achievements: [{ type: String, trim: true }],
    socialLinks: {
      email: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      github: { type: String, trim: true, default: '' },
      portfolio: { type: String, trim: true, default: '' },
      instagram: { type: String, trim: true, default: '' },
      other: { type: String, trim: true, default: '' },
    },
    customization: {
      themeId: {
        type: String,
        enum: [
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
        ],
        default: 'dreamy-lavender',
      },
      layout: {
        type: String,
        enum: ['centered', 'split', 'minimal', 'floating'],
        default: 'centered',
      },
      cardBackground: { type: String, trim: true, default: '' },
      accentColor: { type: String, trim: true, default: '#8B5CF6' },
      textColor: { type: String, trim: true, default: '#1E1B2E' },
      fontFamily: {
        type: String,
        enum: ['Plus Jakarta Sans', 'Inter', 'Georgia', 'Space Grotesk'],
        default: 'Plus Jakarta Sans',
      },
      borderRadius: {
        type: String,
        enum: ['md', 'xl', '2xl', '3xl'],
        default: '3xl',
      },
      shadowIntensity: {
        type: String,
        enum: ['none', 'soft', 'glass', 'glow'],
        default: 'glass',
      },
      decoration: {
        type: String,
        enum: ['none', 'orbs', 'mesh', 'sparkles'],
        default: 'orbs',
      },
      socialStyle: {
        type: String,
        enum: ['pills', 'icons', 'outline'],
        default: 'pills',
      },
      avatar: {
        mode: {
          type: String,
          enum: ['initials', 'upload', 'preset', 'abstract'],
          default: 'initials',
        },
        presetId: { type: String, trim: true, default: 'aurora' },
        bgColor: { type: String, trim: true, default: '#EDE9FE' },
        shape: {
          type: String,
          enum: ['circle', 'squircle', 'rounded'],
          default: 'circle',
        },
      },
    },
    viewsCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    generatedHtml: { type: String, default: '' },
  },
  { timestamps: true }
);

export const Profile = mongoose.model('Profile', profileSchema);
