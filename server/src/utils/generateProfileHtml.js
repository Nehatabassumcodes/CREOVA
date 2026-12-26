import { isSafePhotoUrl } from './validation.js';

export const escapeHtml = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

export const safeUrl = (url = '') => {
  const trimmed = String(url).trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('https://') || trimmed.startsWith('http://')) {
    return escapeHtml(trimmed);
  }
  return '';
};

const THEME_BG_MAP = {
  'dreamy-lavender': 'linear-gradient(135deg, #EDE9FE 0%, #FFFFFF 50%, #FCE7F3 100%)',
  'cotton-candy': 'linear-gradient(135deg, #FCE7F3 0%, #E0F2FE 55%, #FFFFFF 100%)',
  'midnight-galaxy': 'linear-gradient(135deg, #1E1B4B 0%, #312E81 55%, #4C1D95 100%)',
  'soft-minimal': 'linear-gradient(135deg, #FFFFFF 0%, #FAF9F6 100%)',
  'peach-bloom': 'linear-gradient(135deg, #FFEDD5 0%, #FCE7F3 55%, #FFFFFF 100%)',
  'ocean-breeze': 'linear-gradient(135deg, #E0F2FE 0%, #CCFBF1 55%, #FFFFFF 100%)',
  'neon-creator': 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 50%, #4A044E 100%)',
  'professional-ivory': 'linear-gradient(135deg, #FFFBF5 0%, #F3F4F6 100%)',
  'pastel-universe': 'linear-gradient(135deg, #EDE9FE 0%, #FCE7F3 35%, #E0F2FE 70%, #FFEDD5 100%)',
  'modern-gradient': 'linear-gradient(135deg, #C4B5FD 0%, #FBCFE8 50%, #BAE6FD 100%)',
};

const RADIUS_MAP = { md: '12px', xl: '18px', '2xl': '24px', '3xl': '32px' };
const SHADOW_MAP = {
  none: 'none',
  soft: '0 8px 24px -10px rgba(30,27,46,.12)',
  glass: '0 16px 40px -12px rgba(139,92,246,.24)',
  glow: '0 18px 48px -8px rgba(139,92,246,.42)',
};
const SHAPE_MAP = { circle: '9999px', squircle: '28px', rounded: '16px' };

const sectionHeading = (title, accent = '#6D28D9') =>
  `<h3 style="margin:0 0 10px;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.08em;color:${escapeHtml(accent)};">${escapeHtml(title)}</h3>`;

export function generateProfileHtml(profile = {}) {
  const c = profile.customization || {};
  const isDarkTheme = ['midnight-galaxy', 'neon-creator'].includes(c.themeId);
  const bg = c.cardBackground
    ? escapeHtml(c.cardBackground)
    : THEME_BG_MAP[c.themeId] || THEME_BG_MAP['dreamy-lavender'];
  const accent = escapeHtml(c.accentColor || '#8B5CF6');
  const textColor = escapeHtml(c.textColor || (isDarkTheme ? '#F8FAFC' : '#1E1B2E'));
  const fontFamily = escapeHtml(c.fontFamily || 'Plus Jakarta Sans');
  const radius = RADIUS_MAP[c.borderRadius] || '32px';
  const shadow = SHADOW_MAP[c.shadowIntensity] || SHADOW_MAP.glass;
  const avatarShape = SHAPE_MAP[c.avatar?.shape] || '9999px';
  const avatarBg = escapeHtml(c.avatar?.bgColor || '#EDE9FE');
  const panelBg = isDarkTheme ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.72)';
  const mutedText = isDarkTheme ? '#CBD5E1' : '#64607A';

  const templateKey = escapeHtml(profile.template || 'dreamy-pastel');
  const name = escapeHtml(profile.fullName || 'CREOVA Creator');
  const title = escapeHtml(profile.professionalTitle || '');
  const location = escapeHtml(profile.location || '');
  const shortBio = escapeHtml(profile.shortBio || '');
  const aboutMe = escapeHtml(profile.aboutMe || '');
  const personalIntro = escapeHtml(profile.personalIntro || '');
  const slug = escapeHtml(profile.slug || '');

  const initials = escapeHtml(
    (profile.fullName || 'CR')
      .split(' ')
      .filter(Boolean)
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'CR'
  );

  const safePhoto =
    profile.photoUrl && isSafePhotoUrl(profile.photoUrl)
      ? `<img src="${escapeHtml(profile.photoUrl)}" alt="${name}" style="width:96px;height:96px;border-radius:${avatarShape};object-fit:cover;border:3px solid #fff;box-shadow:0 8px 24px rgba(139,92,246,.28);" />`
      : `<div style="width:96px;height:96px;border-radius:${avatarShape};background:${avatarBg};color:${accent};display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;border:3px solid #fff;box-shadow:0 8px 24px rgba(139,92,246,.28);">${initials}</div>`;

  const skillsHtml = (profile.skills || [])
    .filter(Boolean)
    .map(
      (s) =>
        `<span style="display:inline-block;padding:5px 12px;border-radius:9999px;background:#EDE9FE;color:#6D28D9;font-size:12px;font-weight:600;margin:3px;">${escapeHtml(s)}</span>`
    )
    .join('');

  const interestsHtml = (profile.interests || [])
    .filter(Boolean)
    .map(
      (i) =>
        `<span style="display:inline-block;padding:4px 10px;border-radius:9999px;background:#FCE7F3;color:#BE185D;font-size:11px;font-weight:600;margin:2px;">${escapeHtml(i)}</span>`
    )
    .join('');

  const educationItems = (profile.education || []).filter(
    (e) => e && (e.institution || e.degree || e.graduationYear)
  );
  const educationHtml = educationItems.length
    ? `<section style="margin-top:20px;padding:16px;border-radius:18px;background:${panelBg};border:1px solid rgba(139,92,246,.14);text-align:left;">
  ${sectionHeading('Education', accent)}
  ${educationItems
    .map(
      (e) => `<div style="margin-bottom:8px;">
    <div style="font-size:13px;font-weight:700;color:${textColor};">${escapeHtml(e.degree || e.institution)}</div>
    ${e.institution && e.degree ? `<div style="font-size:12px;color:${mutedText};">${escapeHtml(e.institution)}</div>` : ''}
    ${e.graduationYear ? `<div style="font-size:11px;color:${accent};font-weight:600;">${escapeHtml(e.graduationYear)}</div>` : ''}
  </div>`
    )
    .join('')}
</section>`
    : '';

  const experienceItems = (profile.experience || []).filter(
    (x) => x && (x.role || x.company || x.summary)
  );
  const experienceHtml = experienceItems.length
    ? `<section style="margin-top:16px;padding:16px;border-radius:18px;background:${panelBg};border:1px solid rgba(139,92,246,.14);text-align:left;">
  ${sectionHeading('Experience', accent)}
  ${experienceItems
    .map(
      (x) => `<div style="margin-bottom:10px;">
    <div style="font-size:13px;font-weight:700;color:${textColor};">${escapeHtml(x.role || x.company)}</div>
    ${x.company && x.role ? `<div style="font-size:12px;color:${mutedText};">${escapeHtml(x.company)}${x.duration ? ` · ${escapeHtml(x.duration)}` : ''}</div>` : ''}
    ${x.summary ? `<p style="margin:4px 0 0;font-size:12px;line-height:1.5;color:${mutedText};">${escapeHtml(x.summary)}</p>` : ''}
  </div>`
    )
    .join('')}
</section>`
    : '';

  const projectItems = (profile.projects || []).filter(
    (p) => p && (p.name || p.description || p.link)
  );
  const projectsHtml = projectItems.length
    ? `<section style="margin-top:16px;padding:16px;border-radius:18px;background:${panelBg};border:1px solid rgba(139,92,246,.14);text-align:left;">
  ${sectionHeading('Projects', accent)}
  ${projectItems
    .map((p) => {
      const href = safeUrl(p.link);
      return `<div style="margin-bottom:10px;">
    <div style="font-size:13px;font-weight:700;color:${textColor};">${escapeHtml(p.name || 'Project')}</div>
    ${p.description ? `<p style="margin:3px 0 0;font-size:12px;line-height:1.5;color:${mutedText};">${escapeHtml(p.description)}</p>` : ''}
    ${href ? `<a href="${href}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:4px;font-size:11px;font-weight:700;color:${accent};text-decoration:none;">View Project →</a>` : ''}
  </div>`;
    })
    .join('')}
</section>`
    : '';

  const certItems = (profile.certifications || []).filter(Boolean);
  const certificationsHtml = certItems.length
    ? `<section style="margin-top:16px;padding:16px;border-radius:18px;background:${panelBg};border:1px solid rgba(139,92,246,.14);text-align:left;">
  ${sectionHeading('Certifications', accent)}
  <ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.6;color:${mutedText};">
    ${certItems.map((ci) => `<li>${escapeHtml(ci)}</li>`).join('')}
  </ul>
</section>`
    : '';

  const achievementItems = (profile.achievements || []).filter(Boolean);
  const achievementsHtml = achievementItems.length
    ? `<section style="margin-top:16px;padding:16px;border-radius:18px;background:${panelBg};border:1px solid rgba(139,92,246,.14);text-align:left;">
  ${sectionHeading('Achievements', accent)}
  <ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.6;color:${mutedText};">
    ${achievementItems.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}
  </ul>
</section>`
    : '';

  const links = profile.socialLinks || {};
  const socialEntries = [
    ['LinkedIn', safeUrl(links.linkedin)],
    ['GitHub', safeUrl(links.github)],
    ['Portfolio', safeUrl(links.portfolio)],
    ['Instagram', safeUrl(links.instagram)],
    ['Website', safeUrl(links.other)],
  ].filter(([, href]) => Boolean(href));

  if (links.email) {
    socialEntries.unshift(['Email', `mailto:${escapeHtml(links.email)}`]);
  }

  const socialsHtml = socialEntries
    .map(
      ([label, href]) =>
        `<a href="${href}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:6px 14px;border-radius:12px;background:rgba(255,255,255,.88);border:1px solid rgba(139,92,246,.18);color:#1E1B2E;font-size:12px;font-weight:600;text-decoration:none;margin:3px;">${escapeHtml(label)}</a>`
    )
    .join('');

  return `<article class="creova-card creova-template-${templateKey}" style="box-sizing:border-box;width:100%;max-width:560px;margin:0 auto;padding:28px;border-radius:${radius};background:${bg};border:1px solid rgba(255,255,255,.92);box-shadow:${shadow};font-family:'${fontFamily}',system-ui,-apple-system,sans-serif;text-align:center;color:${textColor};">
  <div style="display:flex;justify-content:center;margin-bottom:14px;">${safePhoto}</div>
  <div style="display:inline-block;padding:4px 12px;border-radius:9999px;background:#FCE7F3;color:#BE185D;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;margin-bottom:10px;">${escapeHtml((c.themeId || profile.template || 'creator').replaceAll('-', ' '))}</div>
  <h2 style="margin:0;font-size:24px;font-weight:800;line-height:1.2;">${name}</h2>
  ${title ? `<p style="margin:4px 0 0;font-size:14px;font-weight:600;color:${mutedText};">${title}</p>` : ''}
  ${location ? `<p style="margin:4px 0 0;font-size:12px;color:${mutedText};">${location}</p>` : ''}
  ${shortBio ? `<p style="margin:14px auto 0;max-width:440px;font-size:13px;line-height:1.6;color:${mutedText};">${shortBio}</p>` : ''}
  ${personalIntro ? `<p style="margin:10px auto 0;max-width:440px;font-size:12px;font-style:italic;color:${mutedText};">${personalIntro}</p>` : ''}
  ${aboutMe ? `<section style="margin-top:16px;padding:14px 16px;border-radius:18px;background:${panelBg};border:1px solid rgba(139,92,246,.12);text-align:left;">${sectionHeading('About Me', accent)}<p style="margin:0;font-size:12.5px;line-height:1.6;color:${mutedText};">${aboutMe}</p></section>` : ''}
  ${skillsHtml ? `<div style="margin-top:16px;">${skillsHtml}</div>` : ''}
  ${interestsHtml ? `<div style="margin-top:8px;">${interestsHtml}</div>` : ''}
  ${educationHtml}
  ${experienceHtml}
  ${projectsHtml}
  ${certificationsHtml}
  ${achievementsHtml}
  ${socialsHtml ? `<div style="margin-top:20px;">${socialsHtml}</div>` : ''}
  <footer style="margin-top:22px;font-size:11px;color:${mutedText};">Generated via <strong>CREOVA</strong>${slug ? ` · /profile/${slug}` : ''}</footer>
</article>`;
}
