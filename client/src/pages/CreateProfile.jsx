import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Plus,
  Trash2,
  Save,
  Sparkles,
  Upload,
  CheckCircle2,
} from 'lucide-react';
import { api } from '../api/axios';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ProfilePreviewCard } from '../components/studio/ProfilePreviewCard';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const STEPS = [
  'Basic Info',
  'About Me',
  'Education & Skills',
  'Projects & Experience',
  'Social Links',
  'Review & Generate',
];

export default function CreateProfile() {
  const { user } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialTemplate = params.get('template') || 'dreamy-pastel';

  const [step, setStep] = useState(0);
  const [profileId, setProfileId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  const [form, setForm] = useState({
    template: initialTemplate,
    visibility: 'public',
    fullName: user?.fullName || '',
    professionalTitle: '',
    photoUrl: '',
    location: '',
    shortBio: '',
    aboutMe: '',
    interests: [],
    personalIntro: '',
    education: [{ institution: '', degree: '', graduationYear: '' }],
    skills: [],
    projects: [{ name: '', description: '', link: '' }],
    experience: [{ role: '', company: '', duration: '', summary: '' }],
    certifications: [],
    achievements: [],
    socialLinks: {
      email: user?.email || '',
      linkedin: '',
      github: '',
      portfolio: '',
      instagram: '',
      other: '',
    },
  });

  const updateField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const updateSocial = (key, value) =>
    setForm((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [key]: value },
    }));

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      notify('Upload a JPG, PNG, or WebP image.', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      notify('Image must be smaller than 2MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => updateField('photoUrl', String(reader.result));
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    const val = skillInput.trim();
    if (!val || form.skills.includes(val)) return;
    updateField('skills', [...form.skills, val]);
    setSkillInput('');
  };

  const addInterest = () => {
    const val = interestInput.trim();
    if (!val || form.interests.includes(val)) return;
    updateField('interests', [...form.interests, val]);
    setInterestInput('');
  };

  const updateListItem = (listKey, idx, field, value) => {
    setForm((prev) => {
      const next = [...prev[listKey]];
      next[idx] = { ...next[idx], [field]: value };
      return { ...prev, [listKey]: next };
    });
  };

  const addListItem = (listKey, emptyObj) =>
    setForm((prev) => ({ ...prev, [listKey]: [...prev[listKey], emptyObj] }));

  const removeListItem = (listKey, idx) =>
    setForm((prev) => ({
      ...prev,
      [listKey]: prev[listKey].filter((_, i) => i !== idx),
    }));

  const handleSaveDraft = async () => {
    setSaving(true);
    try {
      await api.get('/auth/csrf');
      const { data } = await api.post('/profiles/draft', {
        ...form,
        profileId,
      });
      setProfileId(data.profile._id);
      notify('Draft saved to MongoDB.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) {
      setStep(0);
      notify('Full name is required.', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await api.get('/auth/csrf');
      const payload = { ...form, status: 'published' };
      const res = profileId
        ? await api.put(`/profiles/${profileId}`, payload)
        : await api.post('/profiles', payload);
      notify('Profile generated and saved to MongoDB!');
      navigate(`/customize/${res.data.profile._id}`);
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const progress = Math.round(((step + 1) / STEPS.length) * 100);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Card className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-lg sm:text-xl font-extrabold text-creova-ink">Profile Creation Studio</h1>
          <p className="text-xs text-creova-muted">Step {step + 1} of {STEPS.length} · {STEPS[step]}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs font-bold text-creova-purple">{progress}%</span>
            <div className="w-32 h-2 rounded-full bg-creova-lavender-soft overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-creova-lavender to-creova-purple transition-all duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>
          <Button variant="secondary" size="sm" onClick={handleSaveDraft} disabled={saving}>
            <Save className="h-3.5 w-3.5" />
            {saving ? 'Saving...' : 'Save Draft'}
          </Button>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <form onSubmit={handleGenerate} className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap gap-2">
            {STEPS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                  idx === step
                    ? 'bg-creova-purple text-white shadow-glow'
                    : idx < step
                    ? 'bg-creova-lavender-soft text-creova-purple'
                    : 'bg-white/75 text-creova-muted border border-creova-border'
                }`}
              >
                {idx < step && <CheckCircle2 className="h-3.5 w-3.5" />}
                {idx + 1}. {label}
              </button>
            ))}
          </div>

          <Card className="p-6 sm:p-8 space-y-5">
            {step === 0 && (
              <>
                <h2 className="text-xl font-extrabold text-creova-ink">Basic Information</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Full Name *" value={form.fullName} onChange={(e) => updateField('fullName', e.target.value)} placeholder="Alex Rivera" required />
                  <Input label="Professional Title" value={form.professionalTitle} onChange={(e) => updateField('professionalTitle', e.target.value)} placeholder="Full-Stack Developer" />
                </div>
                <Input label="Location" value={form.location} onChange={(e) => updateField('location', e.target.value)} placeholder="Hyderabad, India" />
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-creova-ink">Profile Photo (JPG, PNG, WebP · max 2MB)</label>
                  <label className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-creova-lavender bg-white/70 px-4 py-4 text-sm font-semibold text-creova-purple cursor-pointer hover:bg-creova-lavender-soft/40">
                    <Upload className="h-4 w-4" />
                    {form.photoUrl ? 'Change Photo' : 'Upload Photo'}
                    <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handlePhotoUpload} />
                  </label>
                </div>
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-creova-ink">Short Bio</label>
                  <textarea rows={3} value={form.shortBio} onChange={(e) => updateField('shortBio', e.target.value)} placeholder="Building interactive web experiences with Node.js and React." className="w-full rounded-2xl bg-white/80 border border-creova-border px-4 py-3 text-sm outline-none focus:border-creova-lavender focus:ring-4 focus:ring-creova-lavender/20" />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <h2 className="text-xl font-extrabold text-creova-ink">About Me</h2>
                <div className="space-y-1.5">
                  <label className="block text-sm font-semibold text-creova-ink">About Me</label>
                  <textarea rows={4} value={form.aboutMe} onChange={(e) => updateField('aboutMe', e.target.value)} placeholder="Share your background, goals, and what excites you." className="w-full rounded-2xl bg-white/80 border border-creova-border px-4 py-3 text-sm outline-none focus:border-creova-lavender focus:ring-4 focus:ring-creova-lavender/20" />
                </div>
                <Input label="Personal Introduction" value={form.personalIntro} onChange={(e) => updateField('personalIntro', e.target.value)} placeholder="Hi! I love turning ideas into pastel web experiences." />
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-creova-ink">Interests</label>
                  <div className="flex gap-2">
                    <Input value={interestInput} onChange={(e) => setInterestInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addInterest())} placeholder="Add an interest (e.g., 3D Design)" />
                    <Button type="button" variant="secondary" onClick={addInterest}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {form.interests.map((item) => (
                      <Badge key={item} tone="pink">
                        {item}
                        <button type="button" onClick={() => updateField('interests', form.interests.filter((x) => x !== item))} aria-label={`Remove ${item}`}>×</button>
                      </Badge>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h2 className="text-xl font-extrabold text-creova-ink">Education & Skills</h2>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-creova-ink">Skills</label>
                  <div className="flex gap-2">
                    <Input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())} placeholder="Add a skill (e.g., Node.js, Figma)" />
                    <Button type="button" variant="secondary" onClick={addSkill}><Plus className="h-4 w-4" /></Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {form.skills.map((s) => (
                      <Badge key={s} tone="lavender">
                        {s}
                        <button type="button" onClick={() => updateField('skills', form.skills.filter((x) => x !== s))} aria-label={`Remove ${s}`}>×</button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-creova-ink">Education Entries</h3>
                    <Button type="button" variant="ghost" size="sm" onClick={() => addListItem('education', { institution: '', degree: '', graduationYear: '' })}>
                      <Plus className="h-3.5 w-3.5" /> Add Education
                    </Button>
                  </div>
                  {form.education.map((ed, idx) => (
                    <div key={idx} className="rounded-2xl bg-white/70 border border-creova-border p-4 space-y-3">
                      <Input label="Institution" value={ed.institution} onChange={(e) => updateListItem('education', idx, 'institution', e.target.value)} placeholder="University / College" />
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Input label="Degree" value={ed.degree} onChange={(e) => updateListItem('education', idx, 'degree', e.target.value)} placeholder="B.Tech CSE" />
                        <Input label="Graduation Year" value={ed.graduationYear} onChange={(e) => updateListItem('education', idx, 'graduationYear', e.target.value)} placeholder="2027" />
                      </div>
                      {form.education.length > 1 && (
                        <button type="button" onClick={() => removeListItem('education', idx)} className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500">
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h2 className="text-xl font-extrabold text-creova-ink">Projects & Experience</h2>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-creova-ink">Projects</h3>
                    <Button type="button" variant="ghost" size="sm" onClick={() => addListItem('projects', { name: '', description: '', link: '' })}>
                      <Plus className="h-3.5 w-3.5" /> Add Project
                    </Button>
                  </div>
                  {form.projects.map((p, idx) => (
                    <div key={idx} className="rounded-2xl bg-white/70 border border-creova-border p-4 space-y-3">
                      <Input label="Project Name" value={p.name} onChange={(e) => updateListItem('projects', idx, 'name', e.target.value)} placeholder="CREOVA Studio" />
                      <Input label="Description" value={p.description} onChange={(e) => updateListItem('projects', idx, 'description', e.target.value)} placeholder="Digital profile card generator with live preview." />
                      <Input label="Project Link" type="url" value={p.link} onChange={(e) => updateListItem('projects', idx, 'link', e.target.value)} placeholder="https://github.com/..." />
                      {form.projects.length > 1 && (
                        <button type="button" onClick={() => removeListItem('projects', idx)} className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500">
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <h2 className="text-xl font-extrabold text-creova-ink">Social Links & Contact</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input label="Email" type="email" value={form.socialLinks.email} onChange={(e) => updateSocial('email', e.target.value)} placeholder="you@example.com" />
                  <Input label="LinkedIn URL" type="url" value={form.socialLinks.linkedin} onChange={(e) => updateSocial('linkedin', e.target.value)} placeholder="https://linkedin.com/in/..." />
                  <Input label="GitHub URL" type="url" value={form.socialLinks.github} onChange={(e) => updateSocial('github', e.target.value)} placeholder="https://github.com/..." />
                  <Input label="Portfolio Website" type="url" value={form.socialLinks.portfolio} onChange={(e) => updateSocial('portfolio', e.target.value)} placeholder="https://yourportfolio.com" />
                  <Input label="Instagram URL" type="url" value={form.socialLinks.instagram} onChange={(e) => updateSocial('instagram', e.target.value)} placeholder="https://instagram.com/..." />
                  <Input label="Other Link" type="url" value={form.socialLinks.other} onChange={(e) => updateSocial('other', e.target.value)} placeholder="https://..." />
                </div>
              </>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-creova-ink">Review & Generate</h2>
                <div className="rounded-2xl bg-creova-lavender-soft/45 border border-creova-border p-4 text-sm space-y-2">
                  <p><strong>Name:</strong> {form.fullName || '—'}</p>
                  <p><strong>Title:</strong> {form.professionalTitle || '—'}</p>
                  <p><strong>Location:</strong> {form.location || '—'}</p>
                  <p><strong>Skills:</strong> {form.skills.join(', ') || '—'}</p>
                  <p><strong>Template:</strong> {form.template}</p>
                </div>
                <p className="text-xs text-creova-muted">
                  Clicking <strong>Generate Profile</strong> submits your data to Node.js, builds an XSS-safe HTML card snapshot on the server, saves everything in MongoDB, and redirects you to the Customization Studio.
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-creova-border">
              <Button type="button" variant="secondary" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>
              {step < STEPS.length - 1 ? (
                <Button type="button" onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}>
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={submitting}>
                  <Sparkles className="h-4 w-4" />
                  {submitting ? 'Generating...' : 'Generate Profile'}
                </Button>
              )}
            </div>
          </Card>
        </form>

        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-creova-muted">Live Preview</span>
            <Badge tone="blue">Auto-Syncing</Badge>
          </div>
          <ProfilePreviewCard data={form} />
        </div>
      </div>
    </div>
  );
}
