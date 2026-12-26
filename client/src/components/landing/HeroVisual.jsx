import { Sparkles, Github, Linkedin, Globe, QrCode, CheckCircle2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';

export function HeroVisual() {
  return (
    <div className="relative mx-auto flex w-full max-w-lg items-center justify-center py-10 lg:py-14">
      <div className="absolute -top-2 left-6 h-16 w-16 rounded-full orb-3d animate-float-slow opacity-90" />
      <div className="absolute bottom-2 right-4 h-20 w-20 rounded-full bg-gradient-to-br from-creova-pink-soft via-creova-pink to-creova-peach-soft shadow-glass animate-float-delayed" />
      <div className="absolute top-1/2 -left-2 h-10 w-10 rounded-2xl rotate-12 bg-gradient-to-br from-creova-blue-soft to-creova-lavender/60 shadow-soft animate-float-delayed" />

      <Card className="hidden sm:block absolute -right-2 top-6 w-48 rotate-[10deg] p-4 bg-white/70 opacity-85 animate-float-slow">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full bg-gradient-to-br from-creova-blue to-creova-lavender flex items-center justify-center text-xs font-bold text-creova-ink">
            AR
          </div>
          <div>
            <p className="text-xs font-bold text-creova-ink">Alex Rivera</p>
            <p className="text-[10px] text-creova-muted">Developer</p>
          </div>
        </div>
        <div className="mt-3 flex gap-1.5">
          <span className="h-1.5 w-10 rounded-full bg-creova-lavender/60" />
          <span className="h-1.5 w-6 rounded-full bg-creova-pink/70" />
        </div>
      </Card>

      <Card className="relative z-10 w-full max-w-xs sm:max-w-sm rotate-[3deg] p-7 border-white/90 bg-gradient-to-br from-white/95 via-creova-lavender-soft/65 to-creova-pink-soft/55 transition-transform duration-500 hover:rotate-0">
        <div className="flex flex-col items-center text-center">
          <div className="h-24 w-24 rounded-full bg-gradient-to-br from-creova-lavender via-creova-purple to-creova-pink p-1 shadow-glow">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-creova-cream text-2xl font-extrabold text-creova-purple">
              AC
            </div>
          </div>

          <h3 className="mt-4 text-xl font-extrabold text-creova-ink">Aria Chen</h3>
          <p className="text-sm font-medium text-creova-muted">Senior UX Designer</p>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <Badge tone="lavender">Figma</Badge>
            <Badge tone="peach">3D Motion</Badge>
            <Badge tone="pink">UI Design</Badge>
            <Badge tone="blue">WebGL</Badge>
          </div>

          <div className="mt-5 flex items-center gap-4 text-creova-muted">
            <Github className="h-4 w-4" />
            <Linkedin className="h-4 w-4" />
            <Globe className="h-4 w-4" />
          </div>

          <div className="mt-6 w-full rounded-2xl btn-gradient py-2.5 text-sm font-semibold flex items-center justify-center gap-2">
            <Sparkles className="h-4 w-4" />
            Connect
          </div>
        </div>
      </Card>

      <div className="hidden sm:flex absolute bottom-6 -left-3 z-20 glass-panel items-center gap-2.5 rounded-2xl px-4 py-2.5 animate-float-slow">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-creova-blue-soft text-sky-700">
          <QrCode className="h-4 w-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-creova-ink flex items-center gap-1">
            Live Sync <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
          </p>
          <p className="text-[10px] text-creova-muted">QR + PDF Ready</p>
        </div>
      </div>
    </div>
  );
}
