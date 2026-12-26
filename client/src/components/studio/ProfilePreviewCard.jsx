import { Github, Linkedin, Globe, Mail, Instagram, MapPin } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

const gradients = {
  'dreamy-pastel': 'from-white/95 via-creova-lavender-soft/65 to-creova-pink-soft/55',
  minimal: 'from-white via-creova-cream to-creova-lavender-soft/30',
  creative: 'from-creova-pink-soft/80 via-white to-creova-peach-soft/60',
  professional: 'from-creova-blue-soft/70 via-white to-creova-lavender-soft/50',
  developer: 'from-creova-lavender-soft/80 via-white to-creova-blue-soft/60',
  designer: 'from-creova-pink-soft/80 via-creova-lavender-soft/45 to-white',
  student: 'from-creova-peach-soft/70 via-white to-creova-blue-soft/50',
  freelancer: 'from-creova-lavender-soft/70 via-creova-peach-soft/40 to-white',
};

export function ProfilePreviewCard({ data }) {
  const initials = (data.fullName || 'CR')
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const bg = gradients[data.template] || gradients['dreamy-pastel'];
  const links = data.socialLinks || {};

  return (
    <Card className={`p-6 sm:p-7 bg-gradient-to-br ${bg} border-white/90 text-center`}>
      <div className="flex flex-col items-center">
        <div className="h-24 w-24 rounded-full bg-gradient-to-br from-creova-lavender via-creova-purple to-creova-pink p-1 shadow-glow overflow-hidden">
          {data.photoUrl ? (
            <img src={data.photoUrl} alt={data.fullName || 'Profile avatar'} className="h-full w-full rounded-full object-cover bg-white" />
          ) : (
            <div className="h-full w-full rounded-full bg-creova-cream flex items-center justify-center text-2xl font-extrabold text-creova-purple">
              {initials || 'CR'}
            </div>
          )}
        </div>

        <Badge tone="pink" className="mt-3 uppercase tracking-wide text-[10px]">
          {(data.template || 'dreamy-pastel').replace('-', ' ')}
        </Badge>

        <h3 className="mt-2.5 text-xl font-extrabold text-creova-ink">{data.fullName || 'Your Name'}</h3>
        <p className="text-sm font-medium text-creova-muted">{data.professionalTitle || 'Your Professional Title'}</p>

        {data.location && (
          <p className="mt-1 inline-flex items-center gap-1 text-xs text-creova-muted">
            <MapPin className="h-3.5 w-3.5 text-creova-purple" />
            {data.location}
          </p>
        )}

        <p className="mt-3 text-xs leading-relaxed text-creova-muted max-w-xs">
          {data.shortBio || data.aboutMe || 'Your short bio will appear here as you type.'}
        </p>

        {(data.skills || []).length > 0 && (
          <div className="mt-4 flex flex-wrap justify-center gap-1.5">
            {data.skills.slice(0, 8).map((skill) => (
              <Badge key={skill} tone="lavender">{skill}</Badge>
            ))}
          </div>
        )}

        <div className="mt-5 flex items-center justify-center gap-3 text-creova-muted">
          {links.email && <Mail className="h-4 w-4 text-creova-purple" />}
          {links.github && <Github className="h-4 w-4 text-creova-purple" />}
          {links.linkedin && <Linkedin className="h-4 w-4 text-creova-purple" />}
          {links.portfolio && <Globe className="h-4 w-4 text-creova-purple" />}
          {links.instagram && <Instagram className="h-4 w-4 text-creova-purple" />}
        </div>

        <div className="mt-5 w-full rounded-2xl btn-gradient py-2.5 text-xs font-bold">Contact Me</div>
      </div>
    </Card>
  );
}
