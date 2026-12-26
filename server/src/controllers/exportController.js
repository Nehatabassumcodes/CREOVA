import QRCode from 'qrcode';
import PDFDocument from 'pdfkit';
import { Profile } from '../models/Profile.js';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';
import { generateProfileHtml } from '../utils/generateProfileHtml.js';

const assertOwnership = async (id, userId) => {
  const profile = await Profile.findById(id);
  if (!profile) throw new AppError('Profile not found.', 404);
  if (profile.user.toString() !== userId.toString()) {
    throw new AppError('You do not have permission to access this profile.', 403);
  }
  return profile;
};

const getPublicUrl = (slug) => `${env.clientUrl}/profile/${slug}`;

export const exportProfileQr = async (req, res, next) => {
  try {
    const profile = await assertOwnership(req.params.id, req.user._id);
    const url = getPublicUrl(profile.slug);
    const format = req.query.format === 'svg' ? 'svg' : 'png';

    if (format === 'svg') {
      const svg = await QRCode.toString(url, {
        type: 'svg',
        margin: 2,
        color: { dark: '#1E1B2E', light: '#FFFFFF' },
      });
      res.setHeader('Content-Type', 'image/svg+xml');
      res.setHeader('Content-Disposition', `attachment; filename="${profile.slug}-qr.svg"`);
      return res.status(200).send(svg);
    }

    const buffer = await QRCode.toBuffer(url, {
      type: 'png',
      width: 512,
      margin: 2,
      color: { dark: '#1E1B2E', light: '#FFFFFF' },
    });
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Content-Disposition', `attachment; filename="${profile.slug}-qr.png"`);
    return res.status(200).send(buffer);
  } catch (err) {
    return next(err);
  }
};

export const exportProfilePdf = async (req, res, next) => {
  try {
    const profile = await assertOwnership(req.params.id, req.user._id);
    const publicUrl = getPublicUrl(profile.slug);
    const accent = profile.customization?.accentColor || '#8B5CF6';

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${profile.slug}-creova.pdf"`);

    const doc = new PDFDocument({ size: 'A4', margin: 48 });
    doc.pipe(res);

    doc.rect(0, 0, doc.page.width, 10).fill(accent);
    doc.fillColor('#6D28D9').fontSize(10).font('Helvetica-Bold').text('CREOVA · DIGITAL PROFILE CARD', 48, 32);
    doc.moveDown(0.8);

    if (profile.photoUrl && /^data:image\/(png|jpe?g);base64,/i.test(profile.photoUrl)) {
      try {
        const base64Data = profile.photoUrl.split(',')[1];
        const imgBuf = Buffer.from(base64Data, 'base64');
        doc.image(imgBuf, 48, 60, { fit: [72, 72] });
        doc.text('', 136, 60);
      } catch {
        // Fallback silently if image decode fails
      }
    }

    doc.fillColor('#1E1B2E').fontSize(24).font('Helvetica-Bold').text(profile.fullName || 'CREOVA Creator');
    if (profile.professionalTitle) {
      doc.fillColor('#64607A').fontSize(13).font('Helvetica').text(profile.professionalTitle);
    }
    if (profile.location) {
      doc.fillColor('#64607A').fontSize(10).text(profile.location);
    }
    doc.moveDown(0.8);

    if (profile.shortBio || profile.aboutMe) {
      doc.fillColor('#4C4761').fontSize(11).font('Helvetica').text(profile.shortBio || profile.aboutMe, {
        lineGap: 3,
      });
      doc.moveDown(0.8);
    }

    if ((profile.skills || []).length > 0) {
      doc.fillColor(accent).fontSize(11).font('Helvetica-Bold').text('SKILLS');
      doc.fillColor('#1E1B2E').fontSize(10).font('Helvetica').text(profile.skills.join('  •  '));
      doc.moveDown(0.8);
    }

    const edu = (profile.education || []).filter((e) => e.institution || e.degree);
    if (edu.length > 0) {
      doc.fillColor(accent).fontSize(11).font('Helvetica-Bold').text('EDUCATION');
      edu.forEach((e) => {
        doc.fillColor('#1E1B2E').fontSize(10.5).font('Helvetica-Bold').text(e.degree || e.institution);
        doc.fillColor('#64607A').fontSize(9.5).font('Helvetica').text(`${e.institution}${e.graduationYear ? ` (${e.graduationYear})` : ''}`);
      });
      doc.moveDown(0.8);
    }

    const projects = (profile.projects || []).filter((p) => p.name);
    if (projects.length > 0) {
      doc.fillColor(accent).fontSize(11).font('Helvetica-Bold').text('PROJECTS');
      projects.forEach((p) => {
        doc.fillColor('#1E1B2E').fontSize(10.5).font('Helvetica-Bold').text(p.name);
        if (p.description) doc.fillColor('#4C4761').fontSize(9.5).font('Helvetica').text(p.description);
        if (p.link) doc.fillColor('#6D28D9').fontSize(9).text(p.link);
        doc.moveDown(0.3);
      });
      doc.moveDown(0.5);
    }

    const links = profile.socialLinks || {};
    const socialRows = [
      ['Email', links.email],
      ['LinkedIn', links.linkedin],
      ['GitHub', links.github],
      ['Portfolio', links.portfolio],
      ['Instagram', links.instagram],
    ].filter(([, val]) => Boolean(val));

    if (socialRows.length > 0) {
      doc.fillColor(accent).fontSize(11).font('Helvetica-Bold').text('LINKS & CONTACT');
      socialRows.forEach(([label, val]) => {
        doc.fillColor('#1E1B2E').fontSize(9.5).font('Helvetica').text(`${label}: ${val}`);
      });
      doc.moveDown(0.8);
    }

    const qrDataUrl = await QRCode.toDataURL(publicUrl, { width: 120, margin: 1 });
    const qrBuf = Buffer.from(qrDataUrl.split(',')[1], 'base64');
    doc.image(qrBuf, 48, doc.page.height - 150, { width: 76 });
    doc.fillColor('#64607A').fontSize(9).text('Scan to view live profile:', 136, doc.page.height - 122);
    doc.fillColor('#6D28D9').fontSize(9).text(publicUrl, 136, doc.page.height - 108);

    doc.end();
  } catch (err) {
    return next(err);
  }
};

const buildProfileCss = (profile) => {
  const accent = profile.customization?.accentColor || '#8B5CF6';
  const font = profile.customization?.fontFamily || 'Plus Jakarta Sans';
  return `/* CREOVA Exported Stylesheet — ${profile.slug} */
:root {
  --creova-accent: ${accent};
  --creova-ink: #1E1B2E;
  --creova-muted: #64607A;
  --creova-bg: #FFFBF5;
}
* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 40px 16px;
  font-family: '${font}', system-ui, -apple-system, sans-serif;
  background: radial-gradient(circle at top left, #FCE7F3 0%, transparent 45%),
              radial-gradient(circle at top right, #EDE9FE 0%, transparent 45%),
              var(--creova-bg);
  color: var(--creova-ink);
  min-height: 100vh;
}
.creova-card {
  max-width: 560px;
  margin: 0 auto;
  border-radius: 28px;
}
`;
};

export const exportProfileHtmlFile = async (req, res, next) => {
  try {
    const profile = await assertOwnership(req.params.id, req.user._id);
    const cardHtml = generateProfileHtml(profile);
    const fullDoc = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${profile.fullName} — CREOVA Digital Profile</title>
  <style>${buildProfileCss(profile)}</style>
</head>
<body>
${cardHtml}
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${profile.slug}.html"`);
    return res.status(200).send(fullDoc);
  } catch (err) {
    return next(err);
  }
};

export const exportProfileCssFile = async (req, res, next) => {
  try {
    const profile = await assertOwnership(req.params.id, req.user._id);
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${profile.slug}.css"`);
    return res.status(200).send(buildProfileCss(profile));
  } catch (err) {
    return next(err);
  }
};
