import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Save,
  RotateCcw,
  ExternalLink,
  Code2,
  Eye,
  Copy,
  Download,
  Upload,
  Sparkles,
} from 'lucide-react';
import { api } from '../api/axios';
import {
  CREOVA_THEMES,
  DEFAULT_CUSTOMIZATION,
  PRESET_AVATARS,
  ABSTRACT_AVATARS,
} from '../data/themes';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Loader } from '../components/ui/Loader';
import { CustomProfileCard } from '../components/studio/CustomProfileCard';
import { useToast } from '../context/ToastContext';

export default function CustomizeProfile() {
  const { id } = useParams();
  const { notify } = useToast();

  const [profile, setProfile] = useState(null);
  const [customization, setCustomization] = useState(DEFAULT_CUSTOMIZATION);
  const [serverHtml, setServerHtml] = useState('');
  const [rightTab, setRightTab] = useState('code');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadProfile = useCallback(async () => {
    try {
      const { data } = await api.get(`/profiles/${id}`);
      setProfile(data.profile);
      if (data.profile.customization) {
        setCustomization({
          ...DEFAULT_CUSTOMIZATION,
          ...data.profile.customization,
          avatar: {
            ...DEFAULT_CUSTOMIZATION.avatar,
            ...(data.profile.customization.avatar || {}),
          },
        });
      }
      setServerHtml(data.profile.generatedHtml || '');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [id, notify]);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const selectTheme = (theme) => {
    setCustomization((prev) => ({
      ...prev,
      themeId: theme.id,
      accentColor: theme.accent,
      textColor: theme.text,
      cardBackground: '',
    }));
  };

  const updateField = (key, value) =>
    setCustomization((prev) => ({ ...prev, [key]: value }));

  const updateAvatar = (key, value) =>
    setCustomization((prev) => ({
      ...prev,
      avatar: { ...prev.avatar, [key]: value },
    }));

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      notify('Upload JPG, PNG, or WebP only.', 'error');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      notify('Image must be under 2MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setProfile((prev) => ({ ...prev, photoUrl: String(reader.result) }));
      updateAvatar('mode', 'upload');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (nextStatus) => {
    if (!profile) return;
    setSaving(true);
    try {
      await api.get('/auth/csrf');
      const payload = {
        customization,
        photoUrl: profile.photoUrl || '',
        ...(nextStatus ? { status: nextStatus, visibility: 'public' } : {}),
      };
      const { data } = await api.put(`/profiles/${id}`, payload);
      setProfile(data.profile);
      setServerHtml(data.profile.generatedHtml || '');
      notify(nextStatus === 'published' ? 'Profile published live!' : 'Customization saved to MongoDB.');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleRefreshHtml = async () => {
    try {
      const { data } = await api.get(`/profiles/${id}/html`);
      setServerHtml(data.html);
      notify('Server HTML regenerated.');
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(serverHtml);
    notify('HTML copied to clipboard.');
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([serverHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${profile?.slug || 'creova-profile'}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) return <Loader label="Loading Customization Studio..." />;
  if (!profile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <Card className="p-8 space-y-4">
          <h2 className="text-xl font-extrabold">Profile not found</h2>
          <Link to="/create"><Button>Create a Profile</Button></Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 py-6 space-y-5">
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-creova-purple" />
          <div>
            <h1 className="text-base sm:text-lg font-extrabold text-creova-ink">
              Profile Customization Studio
            </h1>
            <p className="text-xs text-creova-muted">
              {profile.fullName} · @{profile.slug}
            </p>
          </div>
          <Badge tone={profile.status === 'published' ? 'blue' : 'peach'}>
            {profile.status}
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => setCustomization(DEFAULT_CUSTOMIZATION)}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <Button variant="secondary" size="sm" onClick={() => handleSave()} disabled={saving}>
            <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Changes'}
          </Button>
          <Link to={`/profile/${profile.slug}`} target="_blank">
            <Button variant="secondary" size="sm">
              <Eye className="h-3.5 w-3.5" /> Preview
            </Button>
          </Link>
          <Button size="sm" onClick={() => handleSave('published')} disabled={saving}>
            <ExternalLink className="h-3.5 w-3.5" /> Publish Profile
          </Button>
        </div>
      </Card>

      <div className="grid gap-5 lg:grid-cols-12 items-start">
        <Card className="lg:col-span-4 p-5 space-y-6 max-h-[82vh] overflow-y-auto">
          <div className="space-y-2.5">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-creova-muted">
              Theme Library (10)
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {CREOVA_THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => selectTheme(t)}
                  className={`rounded-2xl p-2 text-left border transition-all ${
                    customization.themeId === t.id
                      ? 'border-creova-purple ring-2 ring-creova-lavender/40'
                      : 'border-creova-border hover:border-creova-lavender'
                  }`}
                >
                  <div className={`h-8 w-full rounded-xl ${t.bgClass} border border-white/80 mb-1.5`} />
                  <p className="text-[11px] font-bold text-creova-ink truncate">{t.name}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 border-t border-creova-border pt-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-creova-muted">
              Avatar Builder
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {['initials', 'preset', 'abstract', 'upload'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateAvatar('mode', m)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                    customization.avatar.mode === m
                      ? 'bg-creova-purple text-white'
                      : 'bg-white border border-creova-border text-creova-muted'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            {customization.avatar.mode === 'preset' && (
              <div className="grid grid-cols-3 gap-2">
                {PRESET_AVATARS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => updateAvatar('presetId', p.id)}
                    className={`rounded-xl p-2 border text-center ${
                      customization.avatar.presetId === p.id
                        ? 'border-creova-purple bg-creova-lavender-soft/60'
                        : 'border-creova-border bg-white'
                    }`}
                  >
                    <span className="text-xl block">{p.emoji}</span>
                    <span className="text-[10px] font-semibold">{p.label}</span>
                  </button>
                ))}
              </div>
            )}

            {customization.avatar.mode === 'abstract' && (
              <div className="grid grid-cols-2 gap-2">
                {ABSTRACT_AVATARS.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => updateAvatar('presetId', a.id)}
                    className="rounded-xl p-2 border border-creova-border bg-white flex items-center gap-2"
                  >
                    <span className="h-6 w-6 rounded-full" style={{ background: a.gradient }} />
                    <span className="text-xs font-semibold">{a.label}</span>
                  </button>
                ))}
              </div>
            )}

            {customization.avatar.mode === 'upload' && (
              <label className="flex items-center justify-center gap-2 rounded-2xl border border-dashed border-creova-lavender bg-white/80 py-3 text-xs font-semibold text-creova-purple cursor-pointer">
                <Upload className="h-4 w-4" /> Upload JPG / PNG / WebP
                <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handlePhotoUpload} />
              </label>
            )}

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs font-semibold text-creova-muted">Shape</span>
              <div className="flex gap-1">
                {['circle', 'squircle', 'rounded'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => updateAvatar('shape', s)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize ${
                      customization.avatar.shape === s
                        ? 'bg-creova-lavender-soft text-creova-purple'
                        : 'bg-white border border-creova-border text-creova-muted'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 border-t border-creova-border pt-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-creova-muted">
              Colors & Style
            </h3>
            <div className="grid grid-cols-3 gap-2 text-[11px] font-semibold">
              <label className="space-y-1">
                <span>Accent</span>
                <input type="color" value={customization.accentColor} onChange={(e) => updateField('accentColor', e.target.value)} className="h-9 w-full rounded-xl cursor-pointer" />
              </label>
              <label className="space-y-1">
                <span>Text</span>
                <input type="color" value={customization.textColor} onChange={(e) => updateField('textColor', e.target.value)} className="h-9 w-full rounded-xl cursor-pointer" />
              </label>
              <label className="space-y-1">
                <span>Avatar Bg</span>
                <input type="color" value={customization.avatar.bgColor} onChange={(e) => updateAvatar('bgColor', e.target.value)} className="h-9 w-full rounded-xl cursor-pointer" />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <select value={customization.layout} onChange={(e) => updateField('layout', e.target.value)} className="rounded-xl border border-creova-border bg-white px-3 py-2 text-xs font-semibold">
                <option value="centered">Centered Card</option>
                <option value="split">Split Horizontal</option>
                <option value="minimal">Minimal</option>
                <option value="floating">3D Floating</option>
              </select>
              <select value={customization.fontFamily} onChange={(e) => updateField('fontFamily', e.target.value)} className="rounded-xl border border-creova-border bg-white px-3 py-2 text-xs font-semibold">
                <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
                <option value="Inter">Inter</option>
                <option value="Space Grotesk">Space Grotesk</option>
                <option value="Georgia">Georgia</option>
              </select>
              <select value={customization.borderRadius} onChange={(e) => updateField('borderRadius', e.target.value)} className="rounded-xl border border-creova-border bg-white px-3 py-2 text-xs font-semibold">
                <option value="md">Radius: Subtle</option>
                <option value="xl">Radius: Soft</option>
                <option value="2xl">Radius: Rounded</option>
                <option value="3xl">Radius: Pill Card</option>
              </select>
              <select value={customization.shadowIntensity} onChange={(e) => updateField('shadowIntensity', e.target.value)} className="rounded-xl border border-creova-border bg-white px-3 py-2 text-xs font-semibold">
                <option value="none">Shadow: None</option>
                <option value="soft">Shadow: Soft</option>
                <option value="glass">Shadow: Glass</option>
                <option value="glow">Shadow: Glow</option>
              </select>
              <select value={customization.decoration} onChange={(e) => updateField('decoration', e.target.value)} className="rounded-xl border border-creova-border bg-white px-3 py-2 text-xs font-semibold">
                <option value="orbs">Decor: 3D Orbs</option>
                <option value="sparkles">Decor: Sparkles</option>
                <option value="none">Decor: None</option>
              </select>
              <select value={customization.socialStyle} onChange={(e) => updateField('socialStyle', e.target.value)} className="rounded-xl border border-creova-border bg-white px-3 py-2 text-xs font-semibold">
                <option value="pills">Social: Pills</option>
                <option value="icons">Social: Icons</option>
                <option value="outline">Social: Outline</option>
              </select>
            </div>
          </div>
        </Card>

        <div className="lg:col-span-5 flex flex-col justify-center">
          <CustomProfileCard profile={profile} customization={customization} />
        </div>

        <Card className="lg:col-span-3 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => setRightTab('code')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${rightTab === 'code' ? 'bg-creova-lavender-soft text-creova-purple' : 'text-creova-muted'}`}
              >
                <Code2 className="inline h-3.5 w-3.5 mr-1" />HTML
              </button>
              <button
                type="button"
                onClick={() => setRightTab('meta')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${rightTab === 'meta' ? 'bg-creova-lavender-soft text-creova-purple' : 'text-creova-muted'}`}
              >
                Metadata
              </button>
            </div>
            <button type="button" onClick={handleRefreshHtml} className="text-[11px] font-bold text-creova-purple hover:underline">
              Refresh
            </button>
          </div>

          {rightTab === 'code' ? (
            <>
              <pre className="h-[380px] overflow-auto rounded-2xl bg-[#1E1B2E] p-3 text-[11px] leading-relaxed text-purple-100">
                {serverHtml || 'Save your customization to generate server-side HTML.'}
              </pre>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="secondary" size="sm" onClick={handleCopyHtml}>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </Button>
                <Button variant="secondary" size="sm" onClick={handleDownloadHtml}>
                  <Download className="h-3.5 w-3.5" /> Download
                </Button>
              </div>
            </>
          ) : (
            <div className="space-y-2 text-xs text-creova-muted">
              <p><strong>Slug:</strong> /profile/{profile.slug}</p>
              <p><strong>Status:</strong> {profile.status}</p>
              <p><strong>Visibility:</strong> {profile.visibility}</p>
              <p><strong>Storage:</strong> MongoDB Atlas</p>
              <p><strong>HTML Size:</strong> {(serverHtml.length / 1024).toFixed(1)} KB</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
