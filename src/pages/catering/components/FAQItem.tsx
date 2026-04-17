import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type Props = { q: string; a: string; index: number };

export function FAQItem({ q, a, index }: Props) {
  const [open, setOpen] = useState(false);
  const answerId = `faq-answer-${index}`;

  return (
    <div
      className={`group border border-brand-surface/60 rounded-2xl overflow-hidden transition-all duration-300 ${
        open ? 'bg-white shadow-sm' : 'bg-white/60 hover:bg-white hover:shadow-sm'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={answerId}
        className="w-full flex items-center gap-4 px-6 py-5 text-left"
      >
        <span className="text-[11px] font-semibold text-brand-gold/60 min-w-[20px]">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 text-[14px] font-medium text-brand-dark leading-snug">{q}</span>
        <ChevronDown
          size={16}
          className={`text-brand-lavender shrink-0 transition-transform duration-300 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div id={answerId} className="px-6 pb-5 pl-[52px]">
          <p className="text-[13px] text-text-secondary leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}
