import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Palette,
  Eye,
  Share2,
  Trash2,
  FileText,
  CheckCircle2,
  Clock,
  Globe,
  Lock,
} from 'lucide-react';
import { api } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Loader } from '../components/ui/Loader';
import { EmptyState } from '../components/ui/EmptyState';
import { AvatarGraphic } from '../components/studio/AvatarGraphic';

export default function Dashboard() {
  const { user } = useAuth();
  const { notify } = useToast();

  const [profiles, setProfiles] = useState([]);
  const [stats, setStats] = useState({
    totalProfiles: 0,
    publishedProfiles: 0,
    draftProfiles: 0,
    totalViews: 0,
  });
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const loadDashboard = useCallback(async () => {
    try {
      const [listRes, statsRes] = await Promise.all([
        api.get('/profiles/me'),
        api.get('/profiles/stats'),
      ]);
      setProfiles(listRes.data.profiles || []);
      setStats(statsRes.data.stats || { totalProfiles: 0, publishedProfiles: 0, draftProfiles: 0, totalViews: 0 });
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setLoading(false);
    }
  }, [notify]);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this profile permanently?')) return;
    setBusyId(id);
    try {
      await api.get('/auth/csrf');
      await api.delete(`/profiles/${id}`);
      notify('Profile deleted.');
      loadDashboard();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const handleToggleVisibility = async (profile) => {
    const nextVis = profile.visibility === 'public' ? 'private' : 'public';
    setBusyId(profile._id);
    try {
      await api.get('/auth/csrf');
      await api.put(`/profiles/${profile._id}`, { visibility: nextVis });
      notify(`Visibility updated to ${nextVis}.`);
      loadDashboard();
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setBusyId(null);
    }
  };

  const filtered = profiles.filter((p) => {
    if (filter === 'published') return p.status === 'published';
    if (filter === 'draft') return p.status === 'draft';
    return true;
  });

  if (loading) return <Loader label="Loading your CREOVA workspace..." />;

  const statCards = [
    { label: 'Total Profiles', value: stats.totalProfiles, icon: FileText },
    { label: 'Published', value: stats.publishedProfiles, icon: CheckCircle2 },
    { label: 'Drafts', value: stats.draftProfiles, icon: Clock },
    { label: 'Total Profile Views', value: stats.totalViews, icon: Eye },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Card className="p-6 sm:p-8 flex flex-wrap items-center justify-between gap-4 bg-gradient-to-br from-white/90 via-creova-lavender-soft/50 to-creova-pink-soft/45">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-creova-lavender to-creova-pink text-white font-extrabold text-xl flex items-center justify-center shadow-glow">
            {(user?.fullName || 'C').charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-creova-ink">
              Welcome back, {user?.fullName?.split(' ')[0] || 'Creator'}
            </h1>
            <p className="text-sm text-creova-muted">
              Manage your digital profile cards, customize themes, and track real views.
            </p>
          </div>
        </div>
        <Link to="/create">
          <Button size="lg">
            <Plus className="h-4 w-4" /> Create New Profile
          </Button>
        </Link>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map(({ label, value, icon: Icon }) => (
          <Card key={label} hover className="p-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-creova-muted">{label}</p>
              <p className="mt-1 text-3xl font-extrabold text-creova-ink">{value}</p>
            </div>
            <div className="h-11 w-11 rounded-2xl bg-creova-lavender-soft flex items-center justify-center text-creova-purple">
              <Icon className="h-5 w-5" />
            </div>
          </Card>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {['all', 'published', 'draft'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${
                filter === tab
                  ? 'bg-creova-purple text-white shadow-glow'
                  : 'bg-white/80 text-creova-muted border border-creova-border'
              }`}
            >
              {tab} Profiles
            </button>
          ))}
        </div>
        <Link to="/explore" className="text-xs font-bold text-creova-purple hover:underline">
          Explore Community →
        </Link>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No profiles yet"
          description="Create your first CREOVA digital profile card to start customizing and sharing."
          action={
            <Link to="/create">
              <Button>
                <Plus className="h-4 w-4" /> Create Profile
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <Card key={p._id} hover className="p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <AvatarGraphic profile={p} customization={p.customization} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold text-creova-ink truncate">{p.fullName}</h3>
                    <Badge tone={p.status === 'published' ? 'blue' : 'peach'}>{p.status}</Badge>
                  </div>
                  <p className="text-xs text-creova-muted truncate">{p.professionalTitle || 'CREOVA Creator'}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-creova-muted">
                    <span className="capitalize">{(p.template || 'dreamy-pastel').replace('-', ' ')}</span>
                    <span>·</span>
                    <span>{p.viewsCount || 0} views</span>
                    <span>·</span>
                    <button
                      type="button"
                      disabled={busyId === p._id}
                      onClick={() => handleToggleVisibility(p)}
                      className="inline-flex items-center gap-1 font-semibold text-creova-purple hover:underline"
                    >
                      {p.visibility === 'public' ? <Globe className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                      {p.visibility}
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-creova-border">
                <Link to={`/customize/${p._id}`}>
                  <Button variant="secondary" size="sm" className="w-full">
                    <Palette className="h-3.5 w-3.5" /> Customize
                  </Button>
                </Link>
                <Link to={`/profile/${p.slug}`}>
                  <Button variant="secondary" size="sm" className="w-full">
                    <Eye className="h-3.5 w-3.5" /> Preview
                  </Button>
                </Link>
                <Link to={`/share/${p._id}`}>
                  <Button variant="ghost" size="sm" className="w-full">
                    <Share2 className="h-3.5 w-3.5" /> Share & Export
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={busyId === p._id}
                  onClick={() => handleDelete(p._id)}
                  className="text-rose-500 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </Button>
              </div>
              <p className="text-[10px] text-creova-muted">
                Updated {new Date(p.updatedAt).toLocaleDateString()}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
