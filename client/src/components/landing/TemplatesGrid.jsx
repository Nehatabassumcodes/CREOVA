import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

const templates = [
  { id: 'minimal', name: 'Minimal', role: 'Clean & Crisp', initials: 'MK', gradient: 'from-white via-creova-cream to-creova-lavender-soft/40', tone: 'neutral', skills: ['Editorial', 'Clean Type'] },
  { id: 'creative', name: 'Creative', role: 'Bold & Expressive', initials: 'CR', gradient: 'from-creova-pink-soft via-white to-creova-peach-soft/60', tone: 'pink', skills: ['Storytelling', 'Pastel 3D'] },
  { id: 'professional', name: 'Professional', role: 'Executive Ready', initials: 'PR', gradient: 'from-creova-blue-soft/70 via-white to-creova-lavender-soft/50', tone: 'blue', skills: ['Strategy', 'Leadership'] },
  { id: 'developer', name: 'Developer', role: 'Full-Stack Builder', initials: 'AR', gradient: 'from-creova-lavender-soft/80 via-white to-creova-blue-soft/60', tone: 'lavender', skills: ['Node.js', 'React'] },
  { id: 'designer', name: 'Designer', role: 'UI / UX & Motion', initials: 'AC', gradient: 'from-creova-pink-soft/80 via-creova-lavender-soft/40 to-white', tone: 'pink', skills: ['Figma', 'WebGL'] },
  { id: 'student', name: 'Student', role: 'Campus & Internships', initials: 'ST', gradient: 'from-creova-peach-soft/70 via-white to-creova-blue-soft/50', tone: 'peach', skills: ['Projects', 'Resume PDF'] },
  { id: 'freelancer', name: 'Freelancer', role: 'Client Conversion', initials: 'FL', gradient: 'from-creova-lavender-soft/70 via-creova-peach-soft/40 to-white', tone: 'lavender', skills: ['Services', 'Book Me'] },
];

export function TemplatesGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {templates.map((tpl) => (
        <Link key={tpl.id} to={`/create?template=${tpl.id}`} className="group block focus:outline-none">
          <Card hover className={`h-full p-5 bg-gradient-to-br ${tpl.gradient} flex flex-col justify-between border-white/90`}>
            <div>
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 rounded-2xl bg-white/90 shadow-soft flex items-center justify-center text-sm font-extrabold text-creova-purple">
                  {tpl.initials}
                </div>
                <Badge tone={tpl.tone}>{tpl.name}</Badge>
              </div>
              <h3 className="mt-4 text-lg font-extrabold text-creova-ink">{tpl.name} Card</h3>
              <p className="text-xs font-medium text-creova-muted">{tpl.role}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tpl.skills.map((s) => (
                  <span key={s} className="rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-creova-muted border border-creova-border">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-creova-purple group-hover:translate-x-1 transition-transform">
              Use Template
              <ArrowRight className="h-3.5 w-3.5" />
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
