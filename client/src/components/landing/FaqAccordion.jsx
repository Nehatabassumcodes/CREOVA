import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Card } from '../ui/Card';

const faqs = [
  {
    q: 'Is CREOVA free to use?',
    a: 'Yes. Creating, customizing, and sharing your digital profile card with QR codes and PDF export is free as part of our Workora Virtual platform.',
  },
  {
    q: 'Can I switch templates after creating my card?',
    a: 'Yes. You can update themes, pastel palettes, layouts, and content anytime from your Dashboard without changing your public link.',
  },
  {
    q: 'How does sharing work?',
    a: 'Every published card gets a shareable public URL (/u/username), a scannable QR code, and downloadable PDF or HTML/CSS exports.',
  },
  {
    q: 'Is my account secure?',
    a: 'Authentication uses bcrypt password hashing, secure HttpOnly JWT cookies, and CSRF protection on all state-changing routes.',
  },
];

export function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {faqs.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <Card key={item.q} className="overflow-hidden">
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? -1 : idx)}
              className="flex w-full items-center justify-between px-6 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-bold text-creova-ink text-sm sm:text-base">{item.q}</span>
              <ChevronDown className={`h-4 w-4 text-creova-purple transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 text-sm text-creova-muted leading-relaxed">{item.a}</div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
