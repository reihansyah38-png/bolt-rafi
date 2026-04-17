import { useState } from 'react';
import {
  MessageCircle,
  ChevronDown,
  Star,
  Users,
  UtensilsCrossed,
  CheckCircle2,
  Info,
  Camera,
} from 'lucide-react';
import type { CateringPackage } from '../types';
import { formatPrice, buildWALink, accentColors } from '../data';

type Props = { pkg: CateringPackage; index: number };

export function PackageCard({ pkg, index }: Props) {
  const [expanded, setExpanded] = useState(false);

  const isPondokan = pkg.category === 'pondokan';
  const isRecommended = !!pkg.isRecommended;
  const accent = accentColors[index % accentColors.length];

  const waLink = buildWALink(
    `Halo Wina Al-Husna, saya tertarik konsultasi ${pkg.name}${
      pkg.price ? ` (${formatPrice(pkg.price)}/porsi)` : ''
    }. Bisa bantu rekomendasikan susunan menu yang pas untuk acara saya?`
  );

  return (
    <div
      className={`relative flex flex-col h-full rounded-[28px] border-2 bg-white overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-dark/8 ${
        isRecommended
          ? `${accent.border} shadow-lg shadow-brand-gold/12`
          : 'border-brand-surface/50'
      }`}
    >
      {/* Photo */}
      <div className="relative h-44 overflow-hidden bg-brand-surface">
        <img
          src={pkg.photo}
          alt={`Catering ${pkg.name} - Wina Al-Husna Semarang`}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => { e.currentTarget.src = '/assets/catering-placeholder.jpg'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />

        {isRecommended && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-brand-gold text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-sm">
            <Star size={8} fill="white" /> Sweet Spot
          </div>
        )}

        <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
          {pkg.menuExamples.slice(0, 2).map((m) => (
            <span
              key={m}
              className="text-[10px] bg-white/90 text-brand-dark px-2 py-0.5 rounded-full font-medium"
            >
              {m}
            </span>
          ))}
        </div>

        {/* TODO: hapus badge ini setelah foto diganti */}
        <div className="absolute top-3 left-3 flex items-center gap-1 bg-black/50 text-white/70 text-[9px] px-2 py-1 rounded-full">
          <Camera size={9} /> Ganti dengan foto real
        </div>
      </div>

      <div className={`h-1 w-full ${accent.dot}`} />

      <div className="p-5 flex flex-col flex-1">
        {/* Badges */}
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2.5 py-1 rounded-full ${
              isPondokan ? 'bg-amber-50 text-amber-700' : 'bg-brand-cream text-brand-lavender'
            }`}
          >
            {isPondokan ? <UtensilsCrossed size={10} /> : <Users size={10} />}
            {isPondokan ? 'Pondokan' : 'Buffet Prasmanan'}
          </span>
          <span className="inline-flex items-center gap-1 text-[10px] px-2.5 py-1 rounded-full bg-brand-gold/10 text-brand-dark border border-brand-gold/20 font-medium">
            {pkg.guestBadge}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-display text-2xl font-semibold text-brand-dark mb-0.5">{pkg.name}</h3>
        <p className="text-[11px] font-semibold tracking-wider uppercase text-brand-lavender/70 mb-2">
          {pkg.subtitle}
        </p>

        <p className="text-[13px] text-text-secondary leading-relaxed mb-3">{pkg.description}</p>

        {/* Price */}
        {isPondokan ? (
          <div className="mb-1">
            <span className="font-display text-2xl font-semibold text-brand-dark">Custom</span>
          </div>
        ) : (
          <div className="flex items-baseline gap-1.5 mb-1">
            <span className="font-display text-2xl font-semibold text-brand-dark">
              {formatPrice(pkg.price)}
            </span>
            <span className="text-xs text-text-tertiary">/porsi</span>
          </div>
        )}

        <div className="flex items-center gap-1.5 mb-4">
          <div className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
          <span className="text-[11px] text-text-tertiary font-medium">{pkg.minSpendLabel}</span>
        </div>

        {/* Suitable for */}
        <div className="rounded-xl bg-brand-cream border border-brand-surface px-3.5 py-2.5 mb-4">
          <p className="text-[12px] text-brand-dark leading-relaxed">
            <span className="font-semibold">Cocok untuk:</span> {pkg.suitableFor}
          </p>
        </div>

        {/* Features */}
        <div className="mb-3 flex-1">
          <p className="text-[10px] font-semibold tracking-wider uppercase text-text-tertiary mb-2.5">
            Termasuk dalam paket
          </p>
          <ul className="space-y-2">
            {(expanded ? pkg.features : pkg.features.slice(0, 4)).map((f) => (
              <li key={f} className="flex items-start gap-2 text-[12px] text-text-secondary leading-snug">
                <CheckCircle2 size={12} className={`shrink-0 mt-0.5 ${accent.text}`} />
                {f}
              </li>
            ))}
          </ul>
          {pkg.features.length > 4 && (
            <button
              onClick={() => setExpanded(!expanded)}
              aria-expanded={expanded}
              className="mt-2 text-[11px] font-medium text-brand-lavender hover:text-brand-purple flex items-center gap-1 transition-colors"
            >
              {expanded ? 'Sembunyikan' : `+${pkg.features.length - 4} detail lainnya`}
              <ChevronDown size={11} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
            </button>
          )}
        </div>

        {/* Note */}
        {pkg.note && (
          <div className="flex items-start gap-2 text-[11px] px-3 py-2.5 rounded-xl mb-4 bg-emerald-50 text-emerald-700 border border-emerald-100/60 leading-relaxed">
            <Info size={10} className="shrink-0 mt-0.5" />
            <span>{pkg.note}</span>
          </div>
        )}

        {/* CTA */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-full text-[13px] font-semibold transition-all duration-200 ${
            isRecommended
              ? 'bg-gradient-to-r from-brand-gold to-brand-pink text-white hover:opacity-90 shadow-md shadow-brand-gold/20'
              : 'bg-brand-dark text-white hover:bg-brand-purple'
          }`}
        >
          <MessageCircle size={13} />
          Konsultasi Menu & Harga
        </a>
      </div>
    </div>
  );
}
