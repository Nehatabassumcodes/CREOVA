import { Github, Linkedin, Globe, Mail, Instagram, MapPin, Sparkles } from 'lucide-react';
import { CREOVA_THEMES } from '../../data/themes';
import { AvatarGraphic } from './AvatarGraphic';

const RADIUS_CLASS = { md: 'rounded-md', xl: 'rounded-xl', '2xl': 'rounded-2xl', '3xl': 'rounded-3xl' };
const SHADOW_CLASS = { none: 'shadow-none', soft: 'shadow-soft', glass: 'shadow-glass', glow: 'shadow-glow' };

export function CustomProfileCard({ profile, customization }) {
  const theme = CREOVA_THEMES.find((t) => t.id === customization.themeId) || CREOVA_THEMES[0];
  const isSplit = customization.layout === 'split';
  const radius = RADIUS_CLASS[customization.borderRadius] || 'rounded-3xl';
  const shadow = SHADOW_CLASS[customization.shadowIntensity] || 'shadow-glass';
  const links = profile.socialLinks || {};

  const socialItems = [
    { key: 'email', label: 'Email', icon: Mail, href: links.email ? `mailto:${links.email}` : '' },
    { key: 'github', label: 'GitHub', icon: Github, href: links.github },
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: links.linkedin },
    { key: 'portfolio', label: 'Portfolio', icon: Globe, href: links.portfolio },
    { key: 'instagram', label: 'Instagram', icon: Instagram, href: links.instagram },
  ].filter((item) => Boolean(item.href));

  return (
    <div
      className={`relative overflow-hidden p-7 sm:p-8 border border-white/80 transition-all duration-300 ${radius} ${shadow} ${
        customization.cardBackground ? '' : theme.bgClass
      }`}
      style={{
        backgroundColor: customization.cardBackground || undefined,
        color: customization.textColor || theme.text,
        fontFamily: `"${customization.fontFamily || 'Plus Jakarta Sans'}", system-ui, sans-serif`,
      }}
    >
      {customization.decoration === 'orbs' && (
        <>
          <div className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full opacity-35 blur-sm" style={{ background: customization.accentColor }} />
          <div className="pointer-events-none absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-pink-300/40 blur-md" />
        </>
      )}
      {customization.decoration === 'sparkles' && (
        <Sparkles className="pointer-events-none absolute top-5 right-5 h-6 w-6 opacity-50" style={{ color: customization.accentColor }} />
      )}

      <div className={`relative z-10 ${isSplit ? 'flex flex-col sm:flex-row items-center gap-6 text-left' : 'flex flex-col items-center text-center'}`}>
        <AvatarGraphic profile={profile} customization={customization} />

        <div className="flex-1 min-w-0">
          <span
            className="inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider mb-2"
            style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
          >
            {theme.name}
          </span>
          <h2 className="text-2xl font-extrabold leading-tight">
            {profile.fullName || 'Your Name'}
          </h2>
          {profile.professionalTitle && (
            <p className="mt-1 text-sm font-semibold opacity-80">{profile.professionalTitle}</p>
          )}
          {profile.location && (
            <p className="mt-1 inline-flex items-center gap-1 text-xs opacity-70">
              <MapPin className="h-3.5 w-3.5" style={{ color: customization.accentColor }} />
              {profile.location}
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed opacity-85 max-w-md mx-auto">
            {profile.shortBio || profile.aboutMe || 'Customize your theme, avatar, colors, and typography.'}
          </p>

          {(profile.skills || []).length > 0 && (
            <div className={`mt-4 flex flex-wrap gap-1.5 ${isSplit ? 'justify-start' : 'justify-center'}`}>
              {profile.skills.slice(0, 8).map((skill) => (
                <span
                  key={skill}
                  className="rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ backgroundColor: theme.pillBg, color: theme.pillText }}
                >
                  {skill}
                </span>
              ))}
            </div>
          )}

          {socialItems.length > 0 && (
            <div className={`mt-5 flex flex-wrap gap-2 ${isSplit ? 'justify-start' : 'justify-center'}`}>
              {socialItems.map(({ key, label, icon: Icon, href }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 ${
                    customization.socialStyle === 'outline'
                      ? 'rounded-xl border px-3 py-1.5'
                      : customization.socialStyle === 'icons'
                      ? 'h-9 w-9 justify-center rounded-full bg-white/85 text-creova-ink shadow-soft'
                      : 'rounded-xl bg-white/85 px-3 py-1.5 text-creova-ink shadow-soft'
                  }`}
                  style={
                    customization.socialStyle === 'outline'
                      ? { borderColor: customization.accentColor, color: customization.textColor }
                      : undefined
                  }
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: customization.accentColor }} />
                  {customization.socialStyle !== 'icons' && label}
                </a>
              ))}
            </div>
          )}

          <div
            className="mt-6 w-full rounded-2xl py-2.5 text-center text-xs font-bold text-white shadow-glow"
            style={{ backgroundColor: customization.accentColor }}
          >
            Connect with Me
          </div>
        </div>
      </div>
    </div>
  );
}
