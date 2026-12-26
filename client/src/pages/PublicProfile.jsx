import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Copy, ArrowLeft, ExternalLink, GraduationCap, Briefcase, FolderGit2, Award } from 'lucide-react';
import { api } from '../api/axios';
import { DEFAULT_CUSTOMIZATION } from '../data/themes';
import { CustomProfileCard } from '../components/studio/CustomProfileCard';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Loader } from '../components/ui/Loader';
import { EmptyState } from '../components/ui/EmptyState';
import { useToast } from '../context/ToastContext';

export default function PublicProfile() {
  const { slug, username } = useParams();
  const profileSlug = slug || username;
  const { notify } = useToast();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const { data } = await api.get(`/profiles/public/${profileSlug}`);
        if (active) setProfile(data.profile);
      } catch {
        if (active) setProfile(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => { active = false; };
  }, [profileSlug]);

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    notify('Profile link copied!');
  };

  if (loading) return <Loader label="Loading public profile..." />;
  if (!profile) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <EmptyState
          title="Profile not found"
          description="This profile is either private, still a draft, or does not exist."
          action={<Link to="/explore"><Button variant="secondary">Explore Public Profiles</Button></Link>}
        />
      </div>
    );
  }

  const customization = {
    ...DEFAULT_CUSTOMIZATION,
    ...(profile.customization || {}),
    avatar: { ...DEFAULT_CUSTOMIZATION.avatar, ...(profile.customization?.avatar || {}) },
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/explore">
          <Button variant="ghost" size="sm"><ArrowLeft className="h-4 w-4" /> Back to Explore</Button>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="secondary" size="sm" onClick={handleCopy}>
            <Copy className="h-3.5 w-3.5" /> Copy Profile URL
          </Button>
          <Link to="/dashboard"><Button variant="ghost" size="sm">Dashboard</Button></Link>
        </div>
      </div>

      <CustomProfileCard profile={profile} customization={customization} />

      <div className="grid gap-5 md:grid-cols-2">
        {(profile.education || []).length > 0 && (
          <Card className="p-6 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-creova-purple">
              <GraduationCap className="h-4 w-4" /> Education
            </h3>
            {profile.education.map((ed, idx) => (
              <div key={idx} className="text-sm">
                <p className="font-bold text-creova-ink">{ed.degree || ed.institution}</p>
                <p className="text-xs text-creova-muted">{ed.institution} {ed.graduationYear && `· ${ed.graduationYear}`}</p>
              </div>
            ))}
          </Card>
        )}

        {(profile.experience || []).length > 0 && (
          <Card className="p-6 space-y-3">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-creova-purple">
              <Briefcase className="h-4 w-4" /> Experience
            </h3>
            {profile.experience.map((ex, idx) => (
              <div key={idx} className="text-sm">
                <p className="font-bold text-creova-ink">{ex.role || ex.company}</p>
                <p className="text-xs text-creova-muted">{ex.company} {ex.duration && `· ${ex.duration}`}</p>
                {ex.summary && <p className="mt-1 text-xs text-creova-muted">{ex.summary}</p>}
              </div>
            ))}
          </Card>
        )}

        {(profile.projects || []).length > 0 && (
          <Card className="p-6 space-y-3 md:col-span-2">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-creova-purple">
              <FolderGit2 className="h-4 w-4" /> Projects
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {profile.projects.map((pr, idx) => (
                <div key={idx} className="rounded-2xl bg-white/70 border border-creova-border p-4">
                  <p className="font-bold text-creova-ink text-sm">{pr.name}</p>
                  <p className="mt-1 text-xs text-creova-muted">{pr.description}</p>
                  {pr.link && (
                    <a href={pr.link} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-creova-purple hover:underline">
                      View Project <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </Card>
        )}

        {((profile.certifications || []).length > 0 || (profile.achievements || []).length > 0) && (
          <Card className="p-6 space-y-3 md:col-span-2">
            <h3 className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-wider text-creova-purple">
              <Award className="h-4 w-4" /> Certifications & Achievements
            </h3>
            <ul className="list-disc pl-5 text-xs text-creova-muted space-y-1">
              {[...(profile.certifications || []), ...(profile.achievements || [])].map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}
