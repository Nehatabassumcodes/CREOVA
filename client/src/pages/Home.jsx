import { Link } from 'react-router-dom';
import {
  FileEdit,
  Palette,
  Share2,
  CreditCard,
  UserCircle2,
  Eye,
  Link2,
  QrCode,
  FileDown,
  Code2,
  LayoutDashboard,
  Users,
  Sparkles,
  Check,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { HeroVisual } from '../components/landing/HeroVisual';
import { TemplatesGrid } from '../components/landing/TemplatesGrid';
import { ProductShowcase } from '../components/landing/ProductShowcase';
import { FaqAccordion } from '../components/landing/FaqAccordion';
import { useAuth } from '../context/AuthContext';

const steps = [
  { icon: FileEdit, title: '1. Create', desc: 'Enter your details, skills, projects, and tell your story.', tone: 'lavender' },
  { icon: Palette, title: '2. Customize', desc: 'Choose your avatar, dreamy pastel theme, and card design.', tone: 'pink' },
  { icon: Share2, title: '3. Share', desc: 'Publish your profile link, download QR/PDF, and share anywhere.', tone: 'blue' },
];

const features = [
  { icon: CreditCard, title: 'Personalized Profile Cards', desc: 'Clean, modern digital identity cards tailored to your role.' },
  { icon: UserCircle2, title: 'Custom Avatars', desc: 'Personalize your card with expressive avatar styling.' },
  { icon: Palette, title: 'Beautiful Themes', desc: 'Curated lavender, baby pink, powder blue, peach, and cream themes.' },
  { icon: Eye, title: 'Live Preview', desc: 'Watch every edit update your card in real time.' },
  { icon: Link2, title: 'Public Profile Links', desc: 'Share one memorable URL across resumes and social bios.' },
  { icon: QrCode, title: 'QR Code Sharing', desc: 'Instant scannable QR codes for events and portfolios.' },
  { icon: FileDown, title: 'PDF Export', desc: 'Download crisp, print-ready profile cards in one click.' },
  { icon: Code2, title: 'HTML/CSS Export', desc: 'Export clean standalone markup for your own website.' },
  { icon: LayoutDashboard, title: 'Profile Dashboard', desc: 'Manage drafts, published cards, and edits from one hub.' },
  { icon: Users, title: 'Explore Community', desc: 'Discover creative cards from students, devs, and designers.' },
];

const testimonials = [
  { name: 'Ananya Rao', role: 'CS Student · Sample Testimonial', quote: 'CREOVA turned my resume links into a sleek digital card I actually enjoy sharing at hackathons.' },
  { name: 'Rohan Mehta', role: 'Frontend Developer · Sample Testimonial', quote: 'The live preview studio and instant QR sharing saved me hours before my internship showcase.' },
  { name: 'Meera Nair', role: 'UI Designer · Sample Testimonial', quote: 'Finally a profile builder with pastel aesthetics that feels polished and modern instead of cluttered.' },
];

export default function Home() {
  const { user } = useAuth();
  const createTarget = user ? '/create' : '/signup';

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 space-y-24">
      <section className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6 space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-creova-ink leading-[1.08]">
            Your identity deserves more than an{' '}
            <span className="bg-gradient-to-r from-creova-purple via-creova-lavender to-pink-400 bg-clip-text text-transparent">
              ordinary profile.
            </span>
          </h1>
          <p className="max-w-xl text-base sm:text-lg text-creova-muted leading-relaxed">
            Create a stunning digital profile card that captures who you are, what you do and what makes you different.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link to={createTarget}><Button size="lg">Create Your Profile</Button></Link>
            <Link to="/explore"><Button variant="secondary" size="lg">Explore Profiles</Button></Link>
          </div>
        </div>
        <div className="lg:col-span-6"><HeroVisual /></div>
      </section>

      <section id="how-it-works" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge tone="lavender">Simple 3-Step Flow</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">How CREOVA Works</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, desc, tone }) => (
            <Card key={title} hover className="p-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-creova-lavender-soft text-creova-purple">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-creova-ink">{title}</h3>
                <p className="mt-1 text-sm text-creova-muted leading-relaxed">{desc}</p>
                <Badge tone={tone} className="mt-3">Fast & Intuitive</Badge>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <Badge tone="blue">Live Studio</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">Design with Real-Time Preview</h2>
          <p className="mt-2 text-sm text-creova-muted">Fill in your story on the left and watch your card update instantly on the right.</p>
        </div>
        <ProductShowcase />
      </section>

      <section id="features" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge tone="pink">Everything You Need</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">Built for Modern Digital Identities</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {features.map(({ icon: Icon, title, desc }) => (
            <Card key={title} hover className="p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-creova-lavender-soft text-creova-purple mb-3">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-sm font-bold text-creova-ink">{title}</h3>
              <p className="mt-1 text-xs text-creova-muted leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <section id="templates" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge tone="lavender">7 Ready-to-Use Styles</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">Pick a Template That Fits You</h2>
          <p className="mt-2 text-sm text-creova-muted">Select any style below to jump straight into the CREOVA creation studio.</p>
        </div>
        <TemplatesGrid />
      </section>

      <section id="why-creova" className="scroll-mt-24">
        <Card className="p-8 sm:p-10 bg-gradient-to-br from-white/85 via-creova-lavender-soft/45 to-creova-blue-soft/45">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <Badge tone="peach">Why CREOVA?</Badge>
              <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">
                More expressive than a link list. Faster than building from scratch.
              </h2>
              <p className="mt-3 text-sm text-creova-muted leading-relaxed">
                CREOVA combines designer-grade pastel themes, real-time generation, and multi-format exports so students, developers, and creators can stand out anywhere.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {['No coding required', 'Mobile-first responsive cards', 'One-click PDF & QR export', 'Secure HttpOnly cookie auth'].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2.5 rounded-2xl bg-white/80 px-4 py-3 text-sm font-semibold text-creova-ink border border-creova-border">
                  <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                  {benefit}
                </div>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge tone="neutral">Sample Community Voices</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">Loved by Students & Creators</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} hover className="p-6">
              <p className="text-sm text-creova-muted leading-relaxed">“{t.quote}”</p>
              <div className="mt-4 pt-4 border-t border-creova-border">
                <p className="text-sm font-bold text-creova-ink">{t.name}</p>
                <p className="text-xs text-creova-muted">{t.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge tone="blue">FAQ</Badge>
          <h2 className="mt-3 text-3xl font-extrabold text-creova-ink">Frequently Asked Questions</h2>
        </div>
        <FaqAccordion />
      </section>

      <section>
        <Card className="p-10 sm:p-14 text-center bg-gradient-to-br from-creova-lavender-soft/80 via-white to-creova-pink-soft/80 border-white">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-creova-lavender to-creova-pink text-white shadow-glow">
            <Sparkles className="h-7 w-7" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-creova-ink">Ready to stand out?</h2>
          <p className="mt-2 max-w-xl mx-auto text-sm sm:text-base text-creova-muted">
            Create your CREOVA digital profile card in minutes and share it with one link.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to={createTarget}><Button size="lg">Create Your Profile — Free</Button></Link>
            <Link to="/explore"><Button variant="secondary" size="lg">Explore Community</Button></Link>
          </div>
        </Card>
      </section>
    </div>
  );
}
