import { SECTION_BG_IMAGE, ViewId } from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface KesimpulanViewProps {
  onSelectView: (view: ViewId) => void;
}

const ASSESSMENT_PILLARS = [
  { label: 'Layanan', dotColor: 'bg-light-primary' },
  { label: 'Keuangan', dotColor: 'bg-light-secondary' },
  { label: 'Perlindungan', dotColor: 'bg-light-tertiary' },
  { label: 'Kepatuhan', dotColor: 'bg-success' },
];

export function KesimpulanView({ onSelectView }: KesimpulanViewProps) {
  return (
    <section
      id="kesimpulan-dan-saran"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        alt="Latar belakang arsitektur cerah untuk bagian kesimpulan dan saran studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/90 to-light-surface-container-low/95"
      />

      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-primary tracking-wider">
            BAGIAN 04
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-success text-balance">
            Kesimpulan dan Saran
          </h1>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Subbagian Kesimpulan (7 cols) */}
          <article className="lg:col-span-7 bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="w-10 h-10 rounded-full bg-light-tertiary-container text-light-primary flex items-center justify-center shrink-0 shadow-sm">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    summarize
                  </span>
                </span>
                <h2 className="font-headline text-headline-md text-light-on-surface">
                  Kesimpulan
                </h2>
              </header>

              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                Starling Bank adalah bank digital berizin di Inggris yang
                didirikan pada 2014 dan mulai meluncurkan layanan rekening
                melalui aplikasi pada 2017. Layanannya mencakup rekening pribadi
                dan bisnis, fitur pengelolaan keuangan dalam aplikasi, integrasi
                untuk usaha, serta platform teknologi perbankan untuk lembaga
                lain. Data FY2026 menunjukkan bahwa grup Starling beroperasi pada
                skala besar dan tetap mencatat laba, meskipun pendapatannya
                menurun dibandingkan tahun sebelumnya.
              </p>

              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                Kasus Starling menunjukkan bahwa keberhasilan bank digital perlu
                dinilai dari beberapa sisi sekaligus: kemudahan layanan,
                kinerja keuangan, perlindungan nasabah, dan kepatuhan. Denda FCA
                pada 2024 menjadi pengingat bahwa sistem pengendalian risiko
                harus sejalan dengan pertumbuhan usaha.
              </p>
            </div>

            {/* 4 Sisi Penilaian */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Empat Sisi Penilaian Bank Digital
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                {ASSESSMENT_PILLARS.map((pillar) => (
                  <div
                    key={pillar.label}
                    className="bg-light-surface-container-low border border-light-outline-variant rounded px-gutter-sm py-gutter-xs flex items-center gap-gutter-xs"
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${pillar.dotColor} shrink-0`}
                      aria-hidden="true"
                    />
                    <span className="font-label text-label-sm text-light-on-surface">
                      {pillar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Subbagian Saran (5 cols, warm editorial tint) */}
          <article className="lg:col-span-5 bg-light-tertiary-container/65 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span className="w-10 h-10 rounded-full bg-light-secondary-container text-light-secondary flex items-center justify-center shrink-0 shadow-sm">
                  <span
                    className="material-symbols-outlined text-title-lg"
                    aria-hidden="true"
                  >
                    lightbulb
                  </span>
                </span>
                <h2 className="font-headline text-headline-md text-light-on-tertiary-container">
                  Saran
                </h2>
              </header>

              <p className="font-body text-body-lg text-light-on-tertiary-container text-pretty max-w-prose leading-relaxed">
                Untuk pengembangan studi, Starling dapat dibandingkan dengan
                bank digital di Indonesia berdasarkan syarat pembukaan
                rekening, jenis layanan, perlindungan simpanan, dukungan bagi
                usaha kecil, pengelolaan risiko, dan kinerja keuangan. Untuk
                Starling, penguatan pengawasan kejahatan keuangan dan evaluasi
                berkala atas sistem penyaringan nasabah tetap penting agar
                pertumbuhan dan inovasi dapat dipertahankan dengan tata kelola
                yang baik.
              </p>
            </div>

            {/* 2 Arah Saran */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <div className="bg-light-surface/95 border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm shadow-sm flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  compare_arrows
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-secondary">
                    Pengembangan Studi
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Perbandingan dengan bank digital Indonesia
                  </span>
                </div>
              </div>
              <div className="bg-light-surface/95 border border-light-outline-variant rounded-md px-gutter-md py-gutter-sm shadow-sm flex items-start gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary shrink-0 mt-0.5"
                  aria-hidden="true"
                >
                  shield
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-light-primary">
                    Untuk Starling Bank
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Pengawasan kejahatan keuangan &amp; evaluasi penyaringan
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('pembahasan')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Pembahasan</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('judul')}
            className="inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-secondary text-light-on-secondary shadow-[0_6px_16px_-4px_rgba(0,106,97,0.35)] hover:opacity-95 hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              home
            </span>
            <span className="font-label text-label-lg">
              Kembali ke Halaman Judul
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
