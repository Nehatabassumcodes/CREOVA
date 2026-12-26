import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, ArrowRight } from 'lucide-react';
import { api } from '../api/axios';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Loader } from '../components/ui/Loader';
import { EmptyState } from '../components/ui/EmptyState';
import { AvatarGraphic } from '../components/studio/AvatarGraphic';

const CATEGORIES = ['all', 'student', 'developer', 'designer', 'freelancer', 'creative', 'professional', 'minimal'];

export default function ExploreProfiles() {
  const [profiles, setProfiles] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1, total: 0 });
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [skill, setSkill] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProfiles = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const { data } = await api.get('/profiles/explore', {
        params: { q: query, category, skill, page, limit: 12 },
      });
      setProfiles(data.profiles || []);
      setPagination(data.pagination || { page: 1, totalPages: 1, total: 0 });
    } catch {
      setProfiles([]);
    } finally {
      setLoading(false);
    }
  }, [query, category, skill]);

  useEffect(() => {
    const timer = setTimeout(() => fetchProfiles(1), 250);
    return () => clearTimeout(timer);
  }, [fetchProfiles]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <Badge tone="lavender">Community Directory</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-creova-ink">Explore Public Profiles</h1>
        <p className="text-sm text-creova-muted">
          Discover published digital identity cards created by students, developers, and designers.
        </p>
      </div>

      <Card className="p-4 sm:p-5 space-y-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="relative md:col-span-2">
            <Search className="h-4 w-4 text-creova-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, role, bio, or skill..."
              className="w-full rounded-2xl bg-white/85 border border-creova-border pl-10 pr-4 py-2.5 text-sm outline-none focus:border-creova-lavender"
            />
          </div>
          <input
            type="text"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Filter by skill (e.g. React)"
            className="w-full rounded-2xl bg-white/85 border border-creova-border px-4 py-2.5 text-sm outline-none focus:border-creova-lavender"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold capitalize transition-all ${
                category === cat
                  ? 'bg-creova-purple text-white shadow-glow'
                  : 'bg-white border border-creova-border text-creova-muted hover:text-creova-ink'
              }`}
            >
              {cat === 'all' ? 'All Profiles' : cat}
            </button>
          ))}
        </div>
      </Card>

      {loading ? (
        <Loader label="Searching community profiles..." />
      ) : profiles.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matching public profiles"
          description="Try clearing your search filters, or publish your own card from the Dashboard."
          action={<Link to="/create"><Button>Create Your Card</Button></Link>}
        />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {profiles.map((p) => (
              <Card key={p._id} hover className="p-6 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3.5">
                    <AvatarGraphic profile={p} customization={p.customization} size="sm" />
                    <div className="min-w-0">
                      <h3 className="font-extrabold text-creova-ink truncate">{p.fullName}</h3>
                      <p className="text-xs text-creova-muted truncate">{p.professionalTitle || 'CREOVA Creator'}</p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-creova-muted line-clamp-2">
                    {p.shortBio || p.aboutMe || 'Digital profile created on CREOVA.'}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(p.skills || []).slice(0, 4).map((s) => (
                      <Badge key={s} tone="neutral">{s}</Badge>
                    ))}
                  </div>
                </div>
                <Link to={`/profile/${p.slug}`}>
                  <Button variant="secondary" size="sm" className="w-full">
                    View Profile <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </Card>
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-3 pt-4">
              <Button variant="secondary" size="sm" disabled={pagination.page <= 1} onClick={() => fetchProfiles(pagination.page - 1)}>
                Previous
              </Button>
              <span className="text-xs font-semibold text-creova-muted">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <Button variant="secondary" size="sm" disabled={pagination.page >= pagination.totalPages} onClick={() => fetchProfiles(pagination.page + 1)}>
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
