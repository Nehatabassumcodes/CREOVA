export const CREOVA_THEMES = [
  { id: 'dreamy-lavender', name: 'Dreamy Lavender', bgClass: 'bg-gradient-to-br from-[#EDE9FE] via-white to-[#FCE7F3]', accent: '#8B5CF6', text: '#1E1B2E', muted: '#64607A', pillBg: '#EDE9FE', pillText: '#6D28D9', isDark: false },
  { id: 'cotton-candy', name: 'Cotton Candy', bgClass: 'bg-gradient-to-br from-[#FCE7F3] via-[#E0F2FE] to-white', accent: '#EC4899', text: '#1E1B2E', muted: '#64607A', pillBg: '#FCE7F3', pillText: '#BE185D', isDark: false },
  { id: 'midnight-galaxy', name: 'Midnight Galaxy', bgClass: 'bg-gradient-to-br from-[#1E1B4B] via-[#312E81] to-[#4C1D95]', accent: '#A78BFA', text: '#F8FAFC', muted: '#CBD5E1', pillBg: 'rgba(167,139,250,0.22)', pillText: '#E9D5FF', isDark: true },
  { id: 'soft-minimal', name: 'Soft Minimal', bgClass: 'bg-gradient-to-br from-white to-[#FAF9F6]', accent: '#334155', text: '#0F172A', muted: '#64748B', pillBg: '#F1F5F9', pillText: '#334155', isDark: false },
  { id: 'peach-bloom', name: 'Peach Bloom', bgClass: 'bg-gradient-to-br from-[#FFEDD5] via-[#FCE7F3] to-white', accent: '#F97316', text: '#2E1A12', muted: '#7C5D51', pillBg: '#FFEDD5', pillText: '#C2410C', isDark: false },
  { id: 'ocean-breeze', name: 'Ocean Breeze', bgClass: 'bg-gradient-to-br from-[#E0F2FE] via-[#CCFBF1] to-white', accent: '#0284C7', text: '#0C2B3A', muted: '#4B6B7A', pillBg: '#E0F2FE', pillText: '#0369A1', isDark: false },
  { id: 'neon-creator', name: 'Neon Creator', bgClass: 'bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#4A044E]', accent: '#22D3EE', text: '#F8FAFC', muted: '#CBD5E1', pillBg: 'rgba(34,211,238,0.2)', pillText: '#67E8F9', isDark: true },
  { id: 'professional-ivory', name: 'Professional Ivory', bgClass: 'bg-gradient-to-br from-[#FFFBF5] to-[#F3F4F6]', accent: '#4F46E5', text: '#111827', muted: '#4B5563', pillBg: '#E0E7FF', pillText: '#3730A3', isDark: false },
  { id: 'pastel-universe', name: 'Pastel Universe', bgClass: 'bg-gradient-to-br from-[#EDE9FE] via-[#FCE7F3] via-60% to-[#FFEDD5]', accent: '#9333EA', text: '#1E1B2E', muted: '#64607A', pillBg: '#F3E8FF', pillText: '#7E22CE', isDark: false },
  { id: 'modern-gradient', name: 'Modern Gradient', bgClass: 'bg-gradient-to-br from-[#C4B5FD] via-[#FBCFE8] to-[#BAE6FD]', accent: '#6D28D9', text: '#1E1B2E', muted: '#3F3A52', pillBg: 'rgba(255,255,255,0.75)', pillText: '#5B21B6', isDark: false },
];

export const DEFAULT_CUSTOMIZATION = {
  themeId: 'dreamy-lavender',
  layout: 'centered',
  cardBackground: '',
  accentColor: '#8B5CF6',
  textColor: '#1E1B2E',
  fontFamily: 'Plus Jakarta Sans',
  borderRadius: '3xl',
  shadowIntensity: 'glass',
  decoration: 'orbs',
  socialStyle: 'pills',
  avatar: {
    mode: 'initials',
    presetId: 'aurora',
    bgColor: '#EDE9FE',
    shape: 'circle',
  },
};

export const PRESET_AVATARS = [
  { id: 'aurora', label: 'Aurora', emoji: '✨' },
  { id: 'nova', label: 'Nova', emoji: '🚀' },
  { id: 'luna', label: 'Luna', emoji: '🌙' },
  { id: 'pixel', label: 'Pixel', emoji: '🎨' },
  { id: 'coder', label: 'Coder', emoji: '💻' },
  { id: 'flora', label: 'Flora', emoji: '🌸' },
];

export const ABSTRACT_AVATARS = [
  { id: 'prism', label: 'Prism', gradient: 'linear-gradient(135deg,#A78BFA,#F9A8D4,#BAE6FD)' },
  { id: 'sunset', label: 'Sunset', gradient: 'linear-gradient(135deg,#FDBA74,#F9A8D4,#A78BFA)' },
  { id: 'lagoon', label: 'Lagoon', gradient: 'linear-gradient(135deg,#7DD3FC,#99F6E4,#C4B5FD)' },
  { id: 'nebula', label: 'Nebula', gradient: 'linear-gradient(135deg,#312E81,#8B5CF6,#EC4899)' },
];
