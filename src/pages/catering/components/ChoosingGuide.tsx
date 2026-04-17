import { FadeIn } from '../../../components/sections/FadeIn';

const steps = [
  {
    num: '01',
    title: 'Berapa jumlah tamu?',
    desc: '150–300 tamu → Wina C paling ringan masuknya. 250–500 → Wina B paling seimbang. 400+ → Wina A paling efisien.',
  },
  {
    num: '02',
    title: 'Wina A, B, C bukan tingkatan',
    desc: 'Ketiganya adalah pilihan komposisi menu berbeda — beda minimum porsi, beda total masuk, beda kecocokan acara.',
  },
  {
    num: '03',
    title: 'Konsultasi, bukan tebak-tebakan',
    desc: 'Tim kami bantu arahkan susunan menu, tambahan pondokan, dan total budget yang paling pas untuk acara Anda.',
  },
];

export function ChoosingGuide() {
  return (
    <section className="py-12 bg-brand-dark">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-white/30 text-center mb-6">
            Cara memahami paket kami
          </p>
          <div className="grid sm:grid-cols-3 gap-4">
            {steps.map((s) => (
              <div
                key={s.num}
                className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-5 py-5 hover:bg-white/[0.07] transition-colors"
              >
                <span className="text-brand-gold font-display font-semibold text-sm">{s.num}</span>
                <p className="text-white font-semibold text-[13px] mt-1.5 mb-2">{s.title}</p>
                <p className="text-white/50 text-[12px] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-center">
            <p className="text-white/70 text-[14px] leading-relaxed">
              Harga buffet catering mulai dari{' '}
              <span className="text-brand-gold font-semibold">Rp 28.500/porsi</span>{' '}
              hingga{' '}
              <span className="text-brand-gold font-semibold">Rp 44.000/porsi</span>{' '}
              — dengan minimum porsi yang berbeda di tiap paket.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
