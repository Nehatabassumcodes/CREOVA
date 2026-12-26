import { useEffect, useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Copy,
  Share2,
  Download,
  FileDown,
  Code2,
  QrCode,
  ArrowLeft,
  CheckCircle2,
  Palette,
} from 'lucide-react';
import { api } from '../api/axios';
import { DEFAULT_CUSTOMIZATION } from '../data/themes';
import { CustomProfileCard } from '../components/studio/CustomProfileCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Loader } from '../components/ui/Loader';
import { useToast } from '../context/ToastContext';

export default function ShareProfile() {
  const { id } = useParams();
  const { notify } = useToast();

  const [profile, setProfile] = useState(null);
  const [qrUrl, setQrUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(`/profiles/${id}`);
      setProfile(data.profile);

      const qrRes = await api.get(`/profiles/${id}/qr?format=png`, { responseType: 'blob' });
      setQrUrl(URL.createObjectURL(qrRes.data));
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [id, notify]);

  useEffect(() => {
    load();
    return () => {
      if (qrUrl) URL.revokeObjectURL(qrUrl);
    };
  }, [load]);

  if (loading) return <Loader label="Preparing your Share & Export Hub..." />;
  if (!profile) return null;

  const publicUrl = `${window.location.origin}/profile/${profile.slug}`;
  const embedCode = `<iframe src="${publicUrl}" width="100%" height="620" style="border:0;border-radius:24px;" title="${profile.fullName} — CREOVA Profile" loading="lazy"></iframe>`;
  const customization = { ...DEFAULT_CUSTOMIZATION, ...(profile.customization || {}) };

  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    notify(`${label} copied to clipboard!`);
    if (label === 'Profile URL') {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${profile.fullName} — CREOVA Profile`,
          text: profile.shortBio || 'Check out my digital profile card on CREOVA!',
          url: publicUrl,
        });
      } catch {
        // Dismissed
      }
    } else {
      copyText(publicUrl, 'Profile URL');
    }
  };

  const downloadBlob = async (endpoint, filename) => {
    try {
      const res = await api.get(endpoint, { responseType: 'blob' });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      notify(`Downloaded ${filename}`);
    } catch (err) {
      notify(err.message, 'error');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/dashboard">
          <Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4" /> Back to Dashboard</Button>
        </Link>
        <div className="flex items-center gap-2">
          <Link to={`/customize/${id}`}>
            <Button variant="secondary" size="sm"><Palette className="h-3.5 w-3.5" /> Customize</Button>
          </Link>
          <Button size="sm" onClick={handleNativeShare}><Share2 className="h-3.5 w-3.5" /> Share Profile</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-creova-muted">Live Public Card</span>
            <Badge tone={profile.status === 'published' ? 'blue' : 'peach'}>{profile.status} · {profile.visibility}</Badge>
          </div>
          <CustomProfileCard profile={profile} customization={customization} />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <Card className="p-5 space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-creova-purple">Share Your Identity</h2>
            <div className="flex items-center gap-2 rounded-2xl bg-white/85 border border-creova-border px-3 py-2">
              <input type="text" readOnly value={publicUrl} className="flex-1 bg-transparent text-xs font-medium text-creova-ink outline-none" />
              <Button size="sm" onClick={() => copyText(publicUrl, 'Profile URL')}>
                {copied ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </Button>
            </div>
          </Card>

          <Card className="p-5 flex flex-col sm:flex-row items-center gap-5">
            <div className="h-32 w-32 rounded-2xl bg-white p-2 border border-creova-border shadow-soft shrink-0 flex items-center justify-center">
              {qrUrl ? (
                <img src={qrUrl} alt={`QR Code for ${profile.fullName}`} className="h-full w-full rounded-xl" />
              ) : (
                <QrCode className="h-10 w-10 text-creova-muted" />
              )}
            </div>
            <div className="space-y-2.5 flex-1 text-center sm:text-left">
              <h3 className="font-bold text-creova-ink text-sm">Scannable QR Code</h3>
              <p className="text-xs text-creova-muted">Generated live on the server for your exact public profile URL.</p>
              <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                <Button variant="secondary" size="sm" onClick={() => downloadBlob(`/profiles/${id}/qr?format=png`, `${profile.slug}-qr.png`)}>
                  <Download className="h-3.5 w-3.5" /> PNG
                </Button>
                <Button variant="secondary" size="sm" onClick={() => downloadBlob(`/profiles/${id}/qr?format=svg`, `${profile.slug}-qr.svg`)}>
                  <Download className="h-3.5 w-3.5" /> SVG
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="font-bold text-creova-ink text-sm">Export & Download</h3>
            <div className="grid sm:grid-cols-3 gap-2.5">
              <Button variant="secondary" size="sm" onClick={() => downloadBlob(`/profiles/${id}/pdf`, `${profile.slug}-creova.pdf`)}>
                <FileDown className="h-3.5 w-3.5" /> PDF Card
              </Button>
              <Button variant="secondary" size="sm" onClick={() => downloadBlob(`/profiles/${id}/export/html`, `${profile.slug}.html`)}>
                <Code2 className="h-3.5 w-3.5" /> HTML
              </Button>
              <Button variant="secondary" size="sm" onClick={() => downloadBlob(`/profiles/${id}/export/css`, `${profile.slug}.css`)}>
                <Code2 className="h-3.5 w-3.5" /> CSS
              </Button>
            </div>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-creova-ink text-sm">Embed on Your Website</h3>
              <Button variant="ghost" size="sm" onClick={() => copyText(embedCode, 'Embed code')}>
                <Copy className="h-3.5 w-3.5" /> Copy Code
              </Button>
            </div>
            <pre className="rounded-xl bg-[#1E1B2E] p-3 text-[11px] text-purple-100 overflow-x-auto">{embedCode}</pre>
            <p className="text-[11px] text-creova-muted">Paste this snippet into your portfolio, Notion embed, or personal website.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
