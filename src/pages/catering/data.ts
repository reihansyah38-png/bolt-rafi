import type { CateringPackage, Testimonial, FAQEntry, AccentColor } from './types';

// ─── Formatter (cached) ────────────────────────────────────────────────────
const idCurrencyFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export const formatPrice = (price: number): string =>
  price === 0 ? 'Custom' : idCurrencyFormatter.format(price);

export const buildWALink = (msg: string): string =>
  `https://wa.me/628562716686?text=${encodeURIComponent(msg)}`;

// ─── Accent colors ─────────────────────────────────────────────────────────
export const accentColors: AccentColor[] = [
  { border: 'border-brand-lavender/30', dot: 'bg-brand-lavender', text: 'text-brand-lavender' },
  { border: 'border-brand-gold',        dot: 'bg-brand-gold',      text: 'text-brand-gold'      },
  { border: 'border-brand-pink/40',     dot: 'bg-brand-pink',      text: 'text-brand-pink'      },
  { border: 'border-brand-purple/30',   dot: 'bg-brand-purple',    text: 'text-brand-purple'    },
];

// ─── Packages ──────────────────────────────────────────────────────────────
export const cateringPackagesData: CateringPackage[] = [
  {
    id: 'wina-a',
    name: 'Wina A',
    subtitle: 'Untuk Acara Volume Besar',
    price: 28500,
    minPortion: 400,
    minSpendLabel: 'Min. spend Rp 11,4 jt',
    guestBadge: '400–1000+ tamu',
    comparisonLabel: 'Acara besar 400+',
    description:
      'Komposisi menu dirancang untuk efisiensi skala besar. Tetap rapi, tetap memuaskan, tanpa biaya berlebih.',
    highlight: 'Harga per porsi paling efisien untuk tamu 400+',
    suitableFor: 'Resepsi gedung besar, acara adat, atau catering volume tinggi.',
    category: 'buffet',
    note: 'Wina A bukan "paket murah" — ini pilihan komposisi yang paling pas untuk volume besar.',
    photo: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600&h=400&fit=crop',
    menuExamples: ['Ayam Goreng / Bakar', 'Tumis Buncis / Capcay', 'Acar & Sambal', '+ bisa dikustomisasi'],
    features: [
      'Nasi putih',
      'Lauk utama 2 pilihan (ayam/daging/ikan)',
      'Sayur & pelengkap',
      'Acar & sambal',
      'Peralatan saji standar',
      'Tim pelayanan profesional',
    ],
  },
  {
    id: 'wina-b',
    name: 'Wina B',
    subtitle: 'Pilihan Paling Seimbang',
    price: 35000,
    minPortion: 250,
    minSpendLabel: 'Min. spend Rp 8,75 jt',
    guestBadge: '250–500 tamu',
    comparisonLabel: 'Resepsi 250–500',
    description:
      'Titik tengah terbaik antara variasi menu, jumlah tamu, dan budget. Pilihan terbanyak dari keluarga kami.',
    highlight: 'Paling banyak dipilih keluarga di Semarang',
    suitableFor: 'Mayoritas resepsi pernikahan dan acara keluarga menengah.',
    category: 'buffet',
    isRecommended: true,
    note: 'Banyak keluarga merasa paling pas mulai dari paket ini.',
    photo: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
    menuExamples: ['Rendang / Semur Daging', 'Ayam Opor / Bakar', 'Soup Jagung / Soto', '+ bisa dikustomisasi'],
    features: [
      'Nasi putih',
      'Lauk utama 3 pilihan (ayam/daging/ikan)',
      'Soup & pelengkap tambahan',
      'Minuman sajian',
      'Acar & sambal',
      'Peralatan saji lebih lengkap',
      'Tim pelayanan profesional',
    ],
  },
  {
    id: 'wina-c',
    name: 'Wina C',
    subtitle: 'Untuk Acara Intimate',
    price: 44000,
    minPortion: 150,
    minSpendLabel: 'Min. spend Rp 6,6 jt',
    guestBadge: '150–300 tamu',
    comparisonLabel: 'Intimate 150–300',
    description:
      'Total biaya masuk paling ringan. Cocok untuk akad, intimate wedding, atau acara keluarga kecil yang ingin sajian tetap berkesan.',
    highlight: 'Total budget masuk paling rendah mulai Rp 6,6 jt',
    suitableFor: 'Akad, intimate wedding, lamaran, atau arisan keluarga.',
    category: 'buffet',
    note: 'Walau harga/porsi lebih tinggi, minimum spend justru paling rendah karena porsi minimumnya hanya 150.',
    photo: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&h=400&fit=crop',
    menuExamples: ['Nasi Bakar / Nasi Uduk', 'Ayam Rica / Gulai', 'Dessert pilihan', '+ bisa dikustomisasi'],
    features: [
      'Pilihan nasi lebih variatif',
      'Lauk lebih beragam (3–4 jenis)',
      'Soup pilihan',
      'Minuman sajian',
      'Dessert & pelengkap',
      'Setup buffet lebih lengkap',
      'Tim pelayanan profesional',
    ],
  },
  {
    id: 'pondokan',
    name: 'Pondokan & Live Cooking',
    subtitle: 'Tambahan Stall Khas Nusantara',
    price: 0,
    minPortion: null,
    minSpendLabel: 'Mulai dari Rp 1,5 jt/stall',
    guestBadge: 'Fleksibel',
    description:
      'Hidupkan suasana acara dengan stall live cooking. Bisa dipadukan dengan paket buffet manapun.',
    highlight: 'Ndeso · Pesisir · Pecel · Gudeg · Tanah Minang',
    suitableFor: 'Resepsi yang ingin suasana meriah dan pilihan sajian lebih kaya.',
    category: 'pondokan',
    note: 'Jenis pondokan, jumlah stall, dan sistem penyajian bisa disesuaikan saat konsultasi.',
    photo: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    menuExamples: ['Pondokan Ndeso', 'Pondokan Pesisir', 'Pondokan Gudeg', 'Pondokan Tanah Minang'],
    features: [
      'Pondokan Ndeso — sayur lodeh, tempe, pecel',
      'Pondokan Pesisir — ikan bakar, seafood segar',
      'Pondokan Pecel — komplit lauk tradisional',
      'Pondokan Gudeg — krecek, opor, pelengkap',
      'Pondokan Tanah Minang — rendang, gulai otentik',
    ],
  },
];

// ─── Testimonials ──────────────────────────────────────────────────────────
export const cateringTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Salsa & Fadhlan',
    city: 'Semarang',
    eventDate: 'Agustus 2024',
    guestCount: '450 tamu',
    package: 'Wina A',
    quote:
      'Makanannya enak, penyajiannya rapi, dan tamu banyak yang memuji rasanya. Yang bikin tenang, timnya datang tepat waktu dan porsinya lebih dari cukup.',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=80&h=80&fit=crop',
    highlight: 'Porsi lebih dari cukup',
  },
  {
    id: '2',
    name: 'Intan & Reza',
    city: 'Semarang',
    eventDate: 'Maret 2024',
    guestCount: '300 tamu',
    package: 'Wina B',
    quote:
      'Kami ambil paket yang sudah include catering, dan itu sangat membantu. Rasanya enak, porsinya aman, dan pelayanan tim di lapangan juga sigap. Tidak ada satu pun tamu yang komplain soal makanan.',
    avatarUrl: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=80&h=80&fit=crop',
    highlight: 'Tidak ada tamu yang komplain',
  },
  {
    id: '3',
    name: 'Fina & Arga',
    city: 'Semarang',
    eventDate: 'Januari 2024',
    guestCount: '200 tamu',
    package: 'Wina C + Pondokan Ndeso',
    quote:
      'Pondokan Ndeso-nya jadi favorit tamu! Banyak yang balik lagi ke stall. Suasana acaranya jadi lebih hidup dan beda dari resepsi biasa.',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=80&h=80&fit=crop',
    highlight: 'Stall pondokan jadi favorit tamu',
  },
];

// ─── FAQ ───────────────────────────────────────────────────────────────────
export const faqData: FAQEntry[] = [
  {
    q: 'Apakah Wina A, B, C itu urutan dari murah ke premium?',
    a: 'Bukan. Ketiganya adalah pilihan susunan menu yang berbeda — beda komposisi, beda minimum porsi, dan beda kecocokan untuk jenis acara. Wina C justru total masuknya paling rendah karena minimum porsinya hanya 150.',
  },
  {
    q: 'Apakah bisa request menu khusus?',
    a: 'Bisa. Paket adalah titik awal. Menu, jumlah lauk, tambahan pondokan, hingga detail penyajian bisa dibicarakan saat konsultasi bersama tim kami.',
  },
  {
    q: 'Sudah termasuk peralatan makan dan tim pelayanan?',
    a: 'Ya, setiap paket sudah mencakup peralatan saji dan tim pelayanan profesional. Detail lengkap akan dijelaskan saat konsultasi agar tidak ada miskomunikasi.',
  },
  {
    q: 'Berapa estimasi harga pondokan per stall?',
    a: 'Harga pondokan mulai dari sekitar Rp 1,5 juta per stall, tergantung jenis pondokan, jumlah porsi, dan detail penyajian. Hubungi kami untuk hitung estimasi yang lebih akurat sesuai kebutuhan acara Anda.',
  },
  {
    q: 'Berapa lama idealnya booking sebelum acara?',
    a: 'Semakin awal semakin baik agar pilihan tanggal, porsi, dan menu bisa disiapkan matang. Untuk acara mendekati hari H, tetap bisa dikonsultasikan terlebih dahulu.',
  },
  {
    q: 'Bagaimana sistem pembayarannya?',
    a: 'Pembayaran dilakukan bertahap — DP dan pelunasan sesuai kesepakatan. Detail akan dijelaskan saat proses konsultasi berlangsung.',
  },
  {
    q: 'Apakah catering halal bersertifikat?',
    a: 'Ya. Seluruh menu kami menggunakan bahan halal dan diproses sesuai standar halal. Kami siap menunjukkan detail proses saat konsultasi.',
  },
  {
    q: 'Bagaimana dengan sisa makanan setelah acara?',
    a: 'Ketentuan sisa makanan akan dijelaskan secara transparan saat konsultasi — biasanya menjadi hak milik pemesan sesuai kesepakatan awal.',
  },
];
