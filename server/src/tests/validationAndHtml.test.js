import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafePhotoUrl,
  profileCreateSchema,
  profileDraftSchema,
} from '../utils/validation.js';
import { escapeHtml, generateProfileHtml, safeUrl } from '../utils/generateProfileHtml.js';

test('isSafePhotoUrl rejects SVG data URIs and javascript: URLs', () => {
  assert.equal(isSafePhotoUrl('data:image/svg+xml;base64,PHN2Zz4='), false);
  assert.equal(isSafePhotoUrl('javascript:alert(1)'), false);
  assert.equal(isSafePhotoUrl('https://example.com/avatar.png'), true);
  assert.equal(isSafePhotoUrl('data:image/png;base64,iVBORw0KGgo='), true);
  assert.equal(isSafePhotoUrl(''), true);
});

test('profileDraftSchema rejects unexpected fields (mass-assignment protection)', () => {
  const result = profileDraftSchema.safeParse({
    fullName: 'Aria Chen',
    role: 'admin',
    user: 'spoofed-id',
  });
  assert.equal(result.success, false);
});

test('profileCreateSchema accepts valid profile payload', () => {
  const result = profileCreateSchema.safeParse({
    fullName: 'Aria Chen',
    professionalTitle: 'UX Designer',
    skills: ['Figma', 'WebGL'],
    socialLinks: { github: 'https://github.com/ariachen' },
  });
  assert.equal(result.success, true);
});

test('escapeHtml and safeUrl sanitize untrusted user content', () => {
  assert.equal(escapeHtml('<script>alert("x")</script>'), '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;');
  assert.equal(safeUrl('javascript:alert(1)'), '');
  assert.equal(safeUrl('https://creova.app'), 'https://creova.app');
});

test('generateProfileHtml includes all core sections and escapes XSS', () => {
  const html = generateProfileHtml({
    fullName: 'Alex <script>x</script>',
    professionalTitle: 'Developer',
    shortBio: 'Hi there',
    skills: ['Node.js'],
    education: [{ institution: 'SDIES', degree: 'B.Tech', graduationYear: '2027' }],
    experience: [{ role: 'Intern', company: 'Workora', duration: '2026', summary: 'Built CREOVA' }],
    projects: [{ name: 'CREOVA', description: 'Profile studio', link: 'https://example.com' }],
    socialLinks: { github: 'https://github.com/alex' },
    slug: 'alex',
  });
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('Education'));
  assert.ok(html.includes('Experience'));
  assert.ok(html.includes('Projects'));
  assert.ok(html.includes('Node.js'));
  assert.ok(html.includes('/u/alex'));
});

test('generateProfileHtml renders and escapes Certifications and Achievements', () => {
  const html = generateProfileHtml({
    fullName: 'Sindhu',
    certifications: ['AWS AI-DLC <img src=x onerror=alert(1)>'],
    achievements: ['Hackathon Finalist <b>2026</b>'],
    slug: 'sindhu',
  });
  assert.ok(html.includes('Certifications'));
  assert.ok(html.includes('Achievements'));
  assert.ok(!html.includes('<img src=x onerror=alert(1)>'));
  assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  assert.ok(!html.includes('<b>2026</b>'));
  assert.ok(html.includes('&lt;b&gt;2026&lt;/b&gt;'));
});
