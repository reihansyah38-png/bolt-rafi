import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  MessageCircle,
  Calculator,
  ArrowRight,
  Sparkles,
  UtensilsCrossed,
  Leaf,
  Flame,
  ChevronRight,
  Users,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { SectionLabel } from '../components/ui/SectionLabel';
import { FadeIn } from '../components/sections/FadeIn';
import { CTABanner } from '../components/sections/CTABanner';
import { SEO } from '../components/seo/SEO';

import type { FilterType } from './catering/types';
import {
  cateringPackagesData,
  cateringTestimonials,
  faqData,
  formatPrice,
  buildWALink,
} from './catering/data';
import { PackageCard } from './catering/components/PackageCard';
import { FAQItem } from './catering/components/FAQItem';
import { TestimonialCard } from './catering/components/TestimonialCard';
import { ChoosingGuide } from './catering/components/ChoosingGuide';

// ─── FAQ Schema (SEO) ──────────────────────────────────────────────────────
function useFAQSchema() {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'faq-schema-catering';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqData.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
    document.head.appendChild(script);
    return () => { document.getElementById('faq-schema-catering')?.remove(); };
  }, []);
}

// ─── Comparison table (derived dari data) ─────────────────────────────────
function ComparisonTable() {
  const buffetPackages = cateringPackagesData.filter((p) => p.category === 'buffet');
  return (
    <div className="mt-10 rounded-2xl bg-white border border-brand-surface px-6 py-5 max-w-3xl mx-auto">
      <p className="text-center text-[11px] font-semibold tracking-wider uppercase text-text-tertiary mb-4">
        Perbandingan cepat
      </p>
      <div className="grid sm:grid-cols-3 gap-4 text-center">
        {buffetPackages.map((pkg) => (
          <div
            key={pkg.id}
            className={`rounded-xl px-4 py-3 ${
              pkg.isRecommended
                ? 'bg-brand-gold/8 border border-brand-gold/20'
                : 'bg-brand-cream/60'
            }`}
          >
            <p className={`text-[13px] font-semibold mb-1 ${pkg.isRecommended ? 'text-brand-gold' : 'text-brand-dark'}`}>
              {pkg.name}
            </p>
            <p className="text-[12px] text-brand-dark font-medium">
              {formatPrice(pkg.price)}
              <span className="text-text-tertiary font-normal">/porsi</span>
            </p>
            <p className="text-[11px] text-text-tertiary mt-0.5">Min. {pkg.minPortion} porsi</p>
            <p className="text-[11px] text-brand-lavender font-semibold mt-0.5">{pkg.minSpendLabel}</p>
            <p className="text-[10px] text-text-tertiary mt-1">{pkg.comparisonLabel}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
function CateringPackagePage() {
  useFAQSchema();

  const [searchParams, setSearchParams] = useSearchParams();
  const filter = (searchParams.get('filter') as FilterType) ?? 'semua';

  const setFilter = (val: FilterType) => {
    if (val === 'semua') {
      searchParams.delete('filter');
    } else {
      searchParams.set('filter', val);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    if (filter === 'buffet') return cateringPackagesData.filter((p) => p.category === 'buffet');
    if (filter === 'pondokan') return cateringPackagesData.filter((p) => p.category === 'pondokan');
    return cateringPackagesData;
  }, [filter]);

  const filterOptions: { value: FilterType; label: string }[] = [
    { value: 'semua', label: 'Semua Paket' },
    { value: 'buffet', label: 'Buffet Prasmanan' },
    { value: 'pondokan', label: 'Pondokan & Live Cooking' },
  ];

  const waGeneralLink = buildWALink(
    'Halo Wina Al-Husna, saya ingin konsultasi menu dan harga catering.'
  );

  return (
    <>
      <SEO
        title="Paket Catering Semarang | Wina Al Husna"
        description="Paket catering pernikahan di Semarang mulai Rp 28.500/porsi. Buffet prasmanan halal, pondokan khas Nusantara, dan konsultasi gratis."
        path="/paket/catering"
        keywords="paket catering semarang, catering pernikahan semarang, harga catering semarang, buffet wedding semarang"
      />

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 bg-brand-dark overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1555244162-803834f70033?w=1400')] bg-cover bg-center opacity-[0.12]" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/20 via-transparent to-brand-dark" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <div className="flex items-center gap-3 justify-center mb-5">
              <div className="h-px w-10 bg-brand-gold/60" />
              <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-brand-gold">
                Catering Pernikahan · Semarang
              </span>
              <div className="h-px w-10 bg-brand-gold/60" />
            </div>

            <h1 className="font-display text-5xl lg:text-6xl font-semibold text-white mb-5 leading-tight">
              Catering yang Pas,
              <br />
              <span className="text-brand-gold">Bukan Sekadar Murah</span>
            </h1>

            <p className="text-white/60 text-[15px] leading-relaxed max-w-2xl mx-auto mb-8">
              Bingung menentukan pilihan catering untuk acara Anda? Kami bantu arahkan susunan menu,
              jumlah porsi, dan tambahan pondokan agar acara terasa layak — dan tetap sesuai anggaran.
            </p>

            <div className="flex flex-wrap justify-center gap-2.5 mb-10">
              {[
                { icon: <Leaf size={12} />, label: 'Halal & Amanah' },
                { icon: <Flame size={12} />, label: 'Disajikan Fresh' },
                { icon: <UtensilsCrossed size={12} />, label: 'Mulai Rp 28.500/porsi' },
                { icon: <Users size={12} />, label: 'Min. 150 Porsi' },
                { icon: <ShieldCheck size={12} />, label: '17+ Tahun Pengalaman' },
              ].map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.07] border border-white/[0.1] text-white/70 text-[11px] font-medium"
                >
                  <span className="text-brand-gold">{b.icon}</span>
                  {b.label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={waGeneralLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-brand-gold text-white text-[13px] font-semibold hover:bg-brand-gold/90 transition-colors shadow-lg shadow-brand-gold/20"
              >
                <MessageCircle size={14} /> Konsultasi Gratis via WhatsApp
              </a>
              <a
                href="#paket"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/[0.08] border border-white/10 text-white text-[13px] font-medium hover:bg-white/[0.12] transition-colors"
              >
                Lihat Paket <ChevronRight size={13} />
              </a>
            </div>

            <div className="flex items-center justify-center gap-2 mt-5 text-white/35 text-[12px]">
              <Clock size={12} />
              Respon WhatsApp dalam 1 jam di jam kerja
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── HOW TO CHOOSE ──────────────────────────────────────────────────── */}
      <ChoosingGuide />

      {/* ── PACKAGE GRID ───────────────────────────────────────────────────── */}
      <section id="paket" className="py-20 lg:py-28 bg-brand-cream scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-8">
            <SectionLabel centered>Pilihan Paket</SectionLabel>
            <h2 className="font-display text-4xl font-semibold text-brand-dark mt-3 mb-3">
              Paket Catering Kami
            </h2>
            <p className="text-text-secondary text-[14px] max-w-xl mx-auto leading-relaxed">
              Wina A, B, dan C bukan urutan dari murah ke premium — melainkan pilihan komposisi yang
              berbeda sesuai kebutuhan acara Anda.
            </p>
          </FadeIn>

          <FadeIn>
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {filterOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => setFilter(opt.value)}
                  aria-pressed={filter === opt.value}
                  className={`px-5 py-2.5 rounded-full text-[13px] font-medium transition-all ${
                    filter === opt.value
                      ? 'bg-brand-dark text-white shadow-md'
                      : 'bg-white border border-brand-surface text-text-secondary hover:border-brand-gold/40 hover:text-brand-dark'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {filtered.map((pkg, i) => (
              <FadeIn key={pkg.id} delay={i * 0.07}>
                <PackageCard pkg={pkg} index={i} />
              </FadeIn>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center py-16 text-text-secondary text-sm">
              Tidak ada paket sesuai filter ini.
            </p>
          )}

          <FadeIn>
            <ComparisonTable />
          </FadeIn>
        </div>
      </section>

      {/* ── TESTIMONI ──────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white border-t border-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-8">
            <SectionLabel centered>Kata Mereka</SectionLabel>
            <h2 className="font-display text-3xl font-semibold text-brand-dark mt-3 mb-2">
              Yang Bilang Cateringnya Enak
            </h2>
            <p className="text-text-secondary text-[13px] max-w-lg mx-auto">
              Bukan klaim kami — ini dari keluarga yang sudah merasakan langsung.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-3 gap-5">
            {cateringTestimonials.map((t, i) => (
              <FadeIn key={t.id} delay={i * 0.08}>
                <TestimonialCard t={t} />
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="text-center mt-8">
              <Link
                to="/testimoni"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-brand-gold hover:text-brand-pink transition-colors border-b border-brand-gold/30 hover:border-brand-gold pb-0.5"
              >
                Lihat semua testimoni <ArrowRight size={13} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── PONDOKAN HIGHLIGHT ─────────────────────────────────────────────── */}
      <section className="py-16 bg-brand-cream border-t border-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-8">
            <SectionLabel centered>Pondokan Khas</SectionLabel>
            <h2 className="font-display text-3xl font-semibold text-brand-dark mt-3 mb-2">
              5 Pondokan Nusantara
            </h2>
            <p className="text-text-secondary text-[13px] max-w-lg mx-auto">
              Tambahkan nuansa autentik pada prasmanan Anda — bisa dipadukan dengan paket buffet
              manapun. Mulai dari Rp 1,5 jt/stall.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {[
                { name: 'Pondokan Ndeso',        desc: 'Sayur lodeh, tempe, tahu, pecel — cita rasa kampung autentik' },
                { name: 'Pondokan Pesisir',      desc: 'Aneka ikan bakar, seafood, dan olahan pesisir segar' },
                { name: 'Pondokan Pecel',        desc: 'Pecel komplit dengan lauk pauk tradisional Jawa' },
                { name: 'Pondokan Gudeg',        desc: 'Gudeg Jogja lengkap — krecek, opor, dan pelengkapnya' },
                { name: 'Pondokan Tanah Minang', desc: 'Rendang, gulai, sambal hijau — masakan Padang otentik' },
                { name: 'Menu Custom',           desc: 'Ada kebutuhan khusus? Kami bisa sesuaikan dengan konsep acara Anda.', cta: true },
              ].map((p) => (
                <div
                  key={p.name}
                  className={`flex items-start gap-3.5 p-4 rounded-2xl border transition-all ${
                    p.cta
                      ? 'border-brand-gold/30 bg-brand-gold/5 hover:bg-brand-gold/10'
                      : 'border-brand-surface bg-white hover:border-brand-lavender/30 hover:shadow-sm'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${p.cta ? 'bg-brand-gold/20' : 'bg-brand-cream border border-brand-surface'}`}>
                    <UtensilsCrossed size={15} className={p.cta ? 'text-brand-gold' : 'text-brand-lavender'} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-brand-dark mb-0.5">{p.name}</p>
                    <p className="text-[12px] text-text-secondary leading-relaxed">{p.desc}</p>
                    {p.cta && (
                      <a
                        href={buildWALink('Halo, saya ingin konsultasi pondokan custom untuk acara saya.')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] text-brand-gold font-semibold hover:underline"
                      >
                        Tanya via WhatsApp <ChevronRight size={11} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── USE CASES ──────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white border-t border-brand-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-8">
            <h2 className="font-display text-3xl font-semibold text-brand-dark mb-2">
              Untuk Berbagai Jenis Acara
            </h2>
            <p className="text-text-secondary text-[13px] max-w-lg mx-auto">
              Dari akad kecil hingga resepsi besar — kami bantu sesuaikan pilihan.
            </p>
          </FadeIn>
          <FadeIn>
            <div className="grid sm:grid-cols-3 gap-5">
              {[
                { title: 'Akad & Intimate Wedding',     pkg: 'Rekomendasi: Wina C', pkgColor: 'text-brand-pink',     desc: 'Untuk tamu 150–300 orang. Total masuk mulai Rp 6,6 jt dengan sajian yang tetap berkesan.',                                  highlight: false },
                { title: 'Resepsi Gedung',              pkg: 'Rekomendasi: Wina B', pkgColor: 'text-brand-gold',     desc: 'Untuk tamu 250–500 orang. Titik seimbang antara variasi menu, jumlah tamu, dan budget.',                                 highlight: true  },
                { title: 'Resepsi Besar & Acara Adat',  pkg: 'Rekomendasi: Wina A', pkgColor: 'text-brand-lavender', desc: 'Untuk tamu 400+ orang. Harga per porsi paling efisien dengan alur penyajian tetap rapi.', highlight: false },
              ].map((u) => (
                <div
                  key={u.title}
                  className={`rounded-2xl p-6 border transition-all ${
                    u.highlight ? 'border-brand-gold/30 bg-brand-gold/5 shadow-sm' : 'border-brand-surface bg-brand-cream hover:shadow-sm'
                  }`}
                >
                  <h3 className="font-display text-[17px] font-semibold text-brand-dark mb-1.5">{u.title}</h3>
                  <p className={`text-[11px] font-semibold mb-2.5 ${u.pkgColor}`}>{u.pkg}</p>
                  <p className="text-[13px] text-text-secondary leading-relaxed">{u.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── BRIDGE TO WO ───────────────────────────────────────────────────── */}
      <section className="py-16 bg-brand-dark">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <div className="flex items-center gap-3 justify-center mb-3">
              <div className="h-px w-8 bg-brand-gold/50" />
              <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-brand-gold">Paket Lengkap</span>
              <div className="h-px w-8 bg-brand-gold/50" />
            </div>
            <h2 className="font-display text-3xl font-semibold text-white mb-2">
              Ingin Paket Wedding yang Sudah Include Catering?
            </h2>
            <p className="text-white/50 text-[14px] max-w-xl mx-auto">
              Beberapa paket wedding organizer kami sudah mencakup catering — tidak perlu hitung terpisah.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {[
              { to: '/paket',               icon: <Sparkles size={20} className="text-brand-pink" />,   iconBg: 'bg-brand-pink/20', title: 'Paket Wedding Include Catering', desc: 'Beberapa paket WO kami sudah include catering 300–900 tamu.',                              btnCls: 'bg-brand-pink hover:bg-brand-pink/90', label: 'Lihat Paket WO'  },
              { to: '/kalkulator-catering',  icon: <Calculator size={20} className="text-brand-gold" />, iconBg: 'bg-brand-gold/20', title: 'Hitung Estimasi Catering',      desc: 'Gunakan kalkulator kami untuk gambaran budget awal sebelum konsultasi.', btnCls: 'bg-brand-gold hover:bg-brand-gold/90', label: 'Buka Kalkulator' },
            ].map((item) => (
              <FadeIn key={item.to}>
                <div className="flex flex-col h-full bg-white/[0.04] border border-white/[0.08] rounded-2xl p-6 hover:bg-white/[0.07] transition-colors">
                  <div className={`w-11 h-11 rounded-xl ${item.iconBg} flex items-center justify-center mb-4`}>
                    {item.icon}
                  </div>
                  <h3 className="font-display text-[18px] font-semibold text-white mb-1.5">{item.title}</h3>
                  <p className="text-white/50 text-[13px] leading-relaxed mb-5 flex-1">{item.desc}</p>
                  <Link
                    to={item.to}
                    className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full ${item.btnCls} text-white text-[13px] font-semibold transition-colors`}
                  >
                    {item.label} <ArrowRight size={13} />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS ──────────────────────────────────────────────────────────── */}
      <section className="py-10 bg-white border-t border-brand-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-text-tertiary text-center mb-5">
              Alat bantu perencanaan
            </p>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { to: '/kalkulator-catering', icon: <Calculator size={16} className="text-brand-gold" />,    title: 'Kalkulator Catering', desc: 'Estimasi porsi dan budget awal'   },
                { to: '/paket',               icon: <Sparkles size={16} className="text-brand-lavender" />,  title: 'Paket Wedding',       desc: 'WO + catering dalam satu paket'  },
                { to: '/kontak',              icon: <MessageCircle size={16} className="text-brand-pink" />, title: 'Konsultasi Gratis',   desc: 'Diskusi menu & kebutuhan acara'  },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="group flex items-center gap-3 p-4 bg-brand-cream rounded-2xl border border-transparent hover:border-brand-gold/30 hover:bg-white hover:shadow-sm transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-white border border-brand-surface flex items-center justify-center shrink-0 group-hover:border-brand-gold/30 transition-colors">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-brand-dark text-[13px] mb-0.5">{item.title}</p>
                    <p className="text-text-secondary text-[11px]">{item.desc}</p>
                  </div>
                  <ChevronRight size={13} className="text-brand-gold/60 shrink-0" />
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FAQ ────────────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24 bg-brand-cream border-t border-brand-surface">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-10">
            <SectionLabel centered>FAQ</SectionLabel>
            <h2 className="font-display text-3xl font-semibold text-brand-dark mt-3 mb-2">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-text-secondary text-[13px]">
              Pertanyaan spesifik soal catering — bukan jawaban umum.
            </p>
          </FadeIn>
          <div className="space-y-2.5">
            {faqData.map((item, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <FAQItem q={item.q} a={item.a} index={i} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ──────────────────────────────────────────────────────── */}
      <section className="py-16 bg-brand-dark border-t border-white/[0.06]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="rounded-[32px] border border-white/[0.1] bg-white/[0.04] px-6 py-10 sm:px-12 sm:py-12 text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div className="h-px w-8 bg-brand-gold/50" />
                <span className="text-[10px] font-semibold tracking-[0.22em] uppercase text-brand-gold">Konsultasi Gratis</span>
                <div className="h-px w-8 bg-brand-gold/50" />
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-white mb-3">
                Masih Bingung Pilih<br />Wina A, B, atau C?
              </h3>
              <p className="text-white/55 text-[14px] max-w-xl mx-auto leading-relaxed mb-7">
                Ceritakan jumlah tamu, konsep acara, dan budget Anda. Kami bantu arahkan susunan menu
                dan tambahan pondokan yang paling pas — tanpa harus menebak sendiri.
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 mb-7">
                {['Respon cepat via WhatsApp', 'Halal & amanah', '1500+ acara terlayani'].map((item) => (
                  <span key={item} className="px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/[0.1] text-white/60 text-[11px]">
                    {item}
                  </span>
                ))}
              </div>
              <a
                href={waGeneralLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-brand-gold text-white text-[14px] font-semibold hover:bg-brand-gold/90 transition-colors shadow-lg shadow-brand-gold/25"
              >
                <MessageCircle size={15} />
                Konsultasi Menu & Harga
              </a>
              <p className="text-white/30 text-[11px] mt-4 flex items-center justify-center gap-1.5">
                <Clock size={11} />
                Respon dalam 1 jam · Tidak ada komitmen
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <CTABanner />
    </>
  );
}

export default CateringPackagePage;
