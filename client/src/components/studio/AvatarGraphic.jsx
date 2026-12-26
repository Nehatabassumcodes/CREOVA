import { PRESET_AVATARS, ABSTRACT_AVATARS } from '../../data/themes';

const SHAPE_CLASS = {
  circle: 'rounded-full',
  squircle: 'rounded-[28px]',
  rounded: 'rounded-2xl',
};

export function AvatarGraphic({ profile, customization, size = 'lg' }) {
  const avatar = customization?.avatar || {};
  const shape = SHAPE_CLASS[avatar.shape] || 'rounded-full';
  const dim = size === 'sm' ? 'h-12 w-12 text-lg' : 'h-24 w-24 text-3xl';

  const initials = (profile?.fullName || 'CR')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  if (avatar.mode === 'upload' && profile?.photoUrl) {
    return (
      <img
        src={profile.photoUrl}
        alt={profile.fullName || 'Profile avatar'}
        className={`${dim} ${shape} object-cover border-4 border-white shadow-glow`}
      />
    );
  }

  if (avatar.mode === 'preset') {
    const preset = PRESET_AVATARS.find((p) => p.id === avatar.presetId) || PRESET_AVATARS[0];
    return (
      <div
        className={`${dim} ${shape} flex items-center justify-center border-4 border-white shadow-glow`}
        style={{ backgroundColor: avatar.bgColor || '#EDE9FE' }}
        aria-label={preset.label}
      >
        <span className={size === 'sm' ? 'text-xl' : 'text-4xl'}>{preset.emoji}</span>
      </div>
    );
  }

  if (avatar.mode === 'abstract') {
    const abs = ABSTRACT_AVATARS.find((a) => a.id === avatar.presetId) || ABSTRACT_AVATARS[0];
    return (
      <div
        className={`${dim} ${shape} flex items-center justify-center border-4 border-white shadow-glow font-extrabold text-white`}
        style={{ background: abs.gradient }}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`${dim} ${shape} flex items-center justify-center border-4 border-white shadow-glow font-extrabold`}
      style={{
        backgroundColor: avatar.bgColor || '#EDE9FE',
        color: customization?.accentColor || '#8B5CF6',
      }}
    >
      {initials}
    </div>
  );
}
