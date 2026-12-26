import { Sparkles } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function AuthShell({ title, subtitle, children }) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="hidden lg:flex lg:col-span-5 relative flex-col items-center justify-center p-8">
          <div className="absolute -top-4 left-4 h-16 w-16 rounded-full orb-3d animate-float-slow" />
          <div className="absolute bottom-2 right-6 h-14 w-14 rounded-full bg-gradient-to-br from-creova-pink to-creova-peach-soft shadow-glass animate-float-delayed" />

          <Card className="relative w-full max-w-xs -rotate-[3deg] p-6 bg-gradient-to-br from-white/90 via-creova-lavender-soft/65 to-creova-pink-soft/60">
            <Badge tone="lavender">
              <Sparkles className="h-3.5 w-3.5" />
              CREOVA Identity
            </Badge>
            <h2 className="mt-4 text-xl font-extrabold text-creova-ink">
              Create. Express. Stand Out.
            </h2>
            <p className="mt-2 text-sm text-creova-muted leading-relaxed">
              Design your personal 3D pastel profile card, generate QR codes,
              and share one link everywhere.
            </p>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card className="mx-auto max-w-lg p-7 sm:p-9">
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-creova-ink">
                {title}
              </h1>
              <p className="mt-1.5 text-sm text-creova-muted">{subtitle}</p>
            </div>
            {children}
          </Card>
        </div>
      </div>
    </div>
  );
}
