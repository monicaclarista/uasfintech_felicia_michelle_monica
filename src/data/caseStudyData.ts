export type ViewId =
  | 'judul'
  | 'pendahuluan'
  | 'teori'
  | 'pembahasan'
  | 'kesimpulan-dan-saran';

export interface NavItem {
  id: ViewId;
  label: string;
  mobileLabel: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'judul', label: 'Judul', mobileLabel: '1. Judul' },
  { id: 'pendahuluan', label: 'Pendahuluan', mobileLabel: '2. Pendahuluan' },
  { id: 'teori', label: 'Teori', mobileLabel: '3. Teori' },
  { id: 'pembahasan', label: 'Pembahasan', mobileLabel: '4. Pembahasan' },
  {
    id: 'kesimpulan-dan-saran',
    label: 'Kesimpulan dan Saran',
    mobileLabel: '5. Kesimpulan dan Saran',
  },
];

export const HERO_BG_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrDJPaib4g9ypoPjU1yRiPlj1if-ZAW3ZCwFIr1GQIlOHJOmlf6tQu17YkJgyrlWejBxLD1l9d7B7sN8YPhCzUWzki9o7j2HZfCjrBS8HUcDuRstdHnAmjwFZ-cmaEK0nseCeu2xHea_YEq-IIE2cs0qy_-OoAcnka79LneD_CEh4dNu3_lZOfT5i0XuoFvSvW2tnqm7Xh00oKRpRoxKQKKboIGWX0LiEHbrZ65iFHojd1bihTzA-In86QHB';

export const SECTION_BG_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAqA8gtnPjzbENCKXqEDVF1IJUOmZrfkaUeoEzxvjPc4XfKPSM0rnGSl8ZGIggJoisiBQ63PqK9yH4gCslOp5qs9O1P_nGUwgyjnwr9PiOaIRDWv4ACQfm6MMZqUBVP02CqVo7ie8T6_paKEMK0crFS0KOuVn9ebRMwWTVjP6pT6DhKke6c2w2hRYYaShzq0C8Jfcx7sBGFV49czzy_RoH9JBTuY-ZFvPW7j2tXKEhWhf9Aaxf5_Yf5-w';

export interface TeamMember {
  name: string;
  nim: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  { name: 'Felicia Larissa Jonathan', nim: '322410005' },
  { name: 'Michelle Angelina Chandra', nim: '322410012' },
  { name: 'Monica Clarista Gracianna', nim: '322410014' },
];

export interface PdfDocument {
  id: string;
  title: string;
  subtitle: string;
  authorYear: string;
  pages: string;
  publisher: string;
  citation: string;
  keyPoints: string[];
  excerpt: string;
}

export const TEORI_1_PDFS: PdfDocument[] = [
  {
    id: 'banking-on-it',
    title: 'Banking On It',
    subtitle:
      'How I Disrupted an Industry and Changed the Way We Manage Our Money For Ever',
    authorYear: 'Anne Boden (2021)',
    pages: '29 hlm',
    publisher: 'Penguin Business',
    citation:
      'Boden, A. (2021). Banking On It: How I Disrupted an Industry and Changed the Way We Manage Our Money For Ever. London: Penguin Business.',
    keyPoints: [
      'Pengalaman Anne Boden di industri perbankan konvensional yang memperlihatkan proses layanan yang kurang efisien dan belum sepenuhnya berorientasi pada nasabah.',
      'Inisiatif Process Reinvention di AIB yang menyederhanakan pembukaan rekening dan pengajuan kredit secara online.',
      'Pemikiran tersebut menjadi salah satu landasan dalam membangun Starling Bank sebagai bank digital.',
    ],
    excerpt:
      'Sumber rujukan utama mengenai latar belakang pendirian Starling Bank oleh Anne Boden.',
  },
  {
    id: 'cloud-native-transformation',
    title: 'Cloud Native Transformation',
    subtitle: 'Practical Patterns for Innovation (Bab 14: Building a Bank in a Year)',
    authorYear: 'Reznik, Dobson, & Gienow (2019)',
    pages: '54 hlm',
    publisher: "O'Reilly Media",
    citation:
      "Reznik, P., Dobson, J., & Gienow, M. (2019). Cloud Native Transformation: Practical Patterns for Innovation (Bab 14 oleh G. Hawkins). Sebastopol: O'Reilly Media.",
    keyPoints: [
      'Ditulis oleh Greg Hawkins, mantan CTO Starling Bank periode 2016–2018.',
      'Pembangunan full-stack banking system dari awal dengan pendekatan cloud-native.',
      'Mencakup arsitektur sistem, continuous delivery, pendekatan You Build It, You Run It, serta resilient architecture.',
    ],
    excerpt:
      'Studi kasus pembangunan infrastruktur sistem perbankan Starling Bank secara terintegrasi di cloud.',
  },
];

export const TEORI_2_PDFS: PdfDocument[] = [
  {
    id: 'factors-affecting-neobanks',
    title: 'Factors Affecting Neobanks Sustainability',
    subtitle: 'Neobank dan Keberlanjutan Perbankan Digital',
    authorYear: 'Zoran Temelkov (2022)',
    pages: '10 hlm',
    publisher: 'Journal of Economics',
    citation:
      'Temelkov, Z. (2022). Factors Affecting Neobanks Sustainability. Journal of Economics, 7(1), 1–10.',
    keyPoints: [
      'Neobank menjalankan aktivitas perbankan tanpa kantor fisik melalui aplikasi seluler maupun desktop.',
      'Menawarkan kemudahan akses, proses layanan lebih cepat, biaya operasional efisien, dan orientasi kebutuhan nasabah.',
      'Mencantumkan Starling Bank sebagai salah satu neobank asal Inggris yang didirikan pada tahun 2014.',
    ],
    excerpt:
      'Referensi konsep neobank dan posisi Starling Bank sebagai bank digital dari Inggris.',
  },
  {
    id: 'early-days-neobanks-europe',
    title: 'The Early Days of Neobanks in Europe',
    subtitle: 'Teknologi Operasional dan Ekosistem Open Banking',
    authorYear: 'Citterio, Marques, & Tanda (2025)',
    pages: '47 hlm',
    publisher: 'Journal of Financial Services Research',
    citation:
      'Citterio, A., Marques, B. P., & Tanda, A. (2025). The Early Days of Neobanks in Europe. Journal of Financial Services Research.',
    keyPoints: [
      'Menyediakan layanan perbankan bagi nasabah individu maupun usaha kecil dan menengah (UKM).',
      'Infrastruktur berbasis cloud melalui Amazon Web Services (AWS) dan analisis AI/ML dengan Google BigQuery.',
      'Menerapkan Open Banking API bersama mitra seperti Moneybox, SumUp, Currencycloud, dan Vitesse.',
    ],
    excerpt:
      'Penelitian mengenai infrastruktur digital dan kolaborasi mitra pada operasional Starling Bank.',
  },
];

export interface TimelineMilestone {
  year: string;
  description: string;
  accent: 'primary' | 'secondary' | 'tertiary' | 'success';
}

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    year: '2014',
    description: 'Didirikan oleh Anne Boden',
    accent: 'primary',
  },
  {
    year: 'Jul 2016',
    description: 'Memperoleh izin perbankan',
    accent: 'secondary',
  },
  {
    year: 'Mei 2017',
    description: 'Meluncurkan rekening pribadi melalui aplikasi',
    accent: 'tertiary',
  },
  {
    year: 'Mar 2018',
    description: 'Meluncurkan rekening bisnis',
    accent: 'success',
  },
];
