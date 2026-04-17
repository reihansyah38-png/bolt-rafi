import { Quote, Star } from 'lucide-react';
import type { Testimonial } from '../types';

type Props = { t: Testimonial };

export function TestimonialCard({ t }: Props) {
  return (
    <div className="flex flex-col bg-white rounded-2xl border border-brand-surface p-5 hover:shadow-md hover:border-brand-gold/30 transition-all duration-300">
      <Quote size={20} className="text-brand-gold/40 mb-3" />

      <span className="inline-block text-[10px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full mb-3 w-fit">
        ✓ {t.highlight}
      </span>

      <p className="text-[13px] text-text-secondary leading-relaxed flex-1 mb-4">"{t.quote}"</p>

      <div className="flex gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={11} className="text-brand-gold fill-brand-gold" />
        ))}
      </div>

      <div className="flex items-center gap-3 pt-3 border-t border-brand-surface">
        <img
          src={t.avatarUrl}
          alt={t.name}
          loading="lazy"
          className="w-9 h-9 rounded-full object-cover border-2 border-brand-surface"
          onError={(e) => { e.currentTarget.src = '/assets/avatar-placeholder.jpg'; }}
        />
        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-semibold text-brand-dark">{t.name}</p>
          <p className="text-[11px] text-text-tertiary">
            {t.city} · {t.eventDate}
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-semibold text-brand-lavender bg-brand-cream px-2 py-0.5 rounded-full">
            {t.package}
          </span>
          <p className="text-[10px] text-text-tertiary mt-0.5">{t.guestCount}</p>
        </div>
      </div>
    </div>
  );
}
