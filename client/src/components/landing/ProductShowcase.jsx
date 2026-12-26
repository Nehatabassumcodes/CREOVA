import { CheckCircle2, Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

const steps = [
  { label: '1. Basic Info', done: true },
  { label: '2. About Me', done: true },
  { label: '3. Education & Skills', active: true },
  { label: '4. Projects & Work' },
  { label: '5. Social Links' },
];

export function ProductShowcase() {
  return (
    <Card className="p-5 sm:p-8 bg-white/60">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-creova-border">
        <div className="flex items-center gap-2.5">
          <Sparkles className="h-5 w-5 text-creova-purple" />
          <span className="text-sm font-extrabold text-creova-ink">Studio / Create New Profile</span>
          <Badge tone="lavender">Auto-Syncing</Badge>
        </div>
        <div className="flex items-center gap-3 text-xs font-semibold text-creova-muted">
          <span>65% Completed · Step 3 of 5</span>
          <div className="w-24 h-2 rounded-full bg-creova-lavender-soft overflow-hidden">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-creova-lavender to-creova-purple" />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 grid sm:grid-cols-12 gap-4">
          <div className="sm:col-span-4 space-y-2">
            {steps.map((s) => (
              <div
                key={s.label}
                className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold ${
                  s.active ? 'bg-creova-lavender-soft text-creova-purple' : 'bg-white/70 text-creova-muted'
                }`}
              >
                <span>{s.label}</span>
                {s.done && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
              </div>
            ))}
          </div>

          <div className="sm:col-span-8 rounded-2xl bg-white/85 border border-creova-border p-4 space-y-3">
            <div className="rounded-xl bg-gradient-to-r from-creova-lavender-soft to-creova-pink-soft/60 px-4 py-3">
              <p className="text-sm font-extrabold text-creova-ink">Skills & Professional Expertise</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-creova-cream border border-creova-border px-3 py-2">
                <p className="text-[10px] font-semibold text-creova-muted">Full Name</p>
                <p className="font-bold text-creova-ink">Alex Rivera</p>
              </div>
              <div className="rounded-xl bg-creova-cream border border-creova-border px-3 py-2">
                <p className="text-[10px] font-semibold text-creova-muted">Role</p>
                <p className="font-bold text-creova-ink truncate">Full-Stack Developer</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['React', 'Node.js', 'TypeScript', 'Three.js', 'UI/UX', 'MongoDB'].map((tag) => (
                <Badge key={tag} tone="neutral">{tag}</Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-creova-lavender-soft/60 via-white to-creova-pink-soft/50 border border-white p-6 flex flex-col items-center justify-center text-center">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-creova-lavender to-creova-pink p-0.5 shadow-glow">
            <div className="h-full w-full rounded-full bg-creova-cream flex items-center justify-center text-lg font-extrabold text-creova-purple">
              AR
            </div>
          </div>
          <Badge tone="lavender" className="mt-3">DEVELOPER</Badge>
          <h4 className="mt-2 text-lg font-extrabold text-creova-ink">Alex Rivera</h4>
          <p className="text-xs text-creova-muted">@alexrivera</p>
          <p className="mt-2 max-w-xs text-xs text-creova-muted">
            Building interactive web experiences with Node.js, React, and pastel 3D design systems.
          </p>
          <div className="mt-4 w-full max-w-[200px] rounded-xl bg-creova-lavender-soft py-2 text-xs font-bold text-creova-purple">
            Contact Me
          </div>
        </div>
      </div>
    </Card>
  );
}
