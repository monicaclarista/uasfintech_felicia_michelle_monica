import { motion } from 'motion/react';
import { SECTION_BG_IMAGE, ViewId } from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface PembahasanViewProps {
  onSelectView: (view: ViewId) => void;
}

export function PembahasanView({ onSelectView }: PembahasanViewProps) {
  const chartBars = [
    {
      label: 'Simpanan Nasabah',
      value: '£12,7 miliar',
      widthPct: 100,
      colorClass: 'bg-light-primary',
      textClass: 'text-light-primary',
    },
    {
      label: 'Pendapatan Grup',
      value: '£887,4 juta',
      widthPct: 80,
      colorClass: 'bg-light-secondary',
      textClass: 'text-light-secondary',
    },
    {
      label: 'Laba Sebelum Pajak',
      value: '£217,1 juta',
      widthPct: 33.3,
      colorClass: 'bg-light-tertiary',
      textClass: 'text-light-tertiary',
    },
  ];

  return (
    <section
      id="pembahasan"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        alt="Latar belakang arsitektur cerah untuk bagian pembahasan studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/90 to-light-surface-container-low/95"
      />

      {/* Editorial Header */}
      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-primary tracking-wider">
              BAGIAN 03
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-tertiary text-balance">
              Pembahasan / Opini Subjektif
            </h1>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* CARD 1: Layanan & Kekuatan Aplikasi (7 cols) */}
          <article className="lg:col-span-7 bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-primary"
                    aria-hidden="true"
                  >
                    smartphone
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Layanan dan Kekuatan Aplikasi
                  </h2>
                </div>
                <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low text-light-primary border border-light-outline-variant font-label text-label-sm">
                  Aplikasi
                </span>
              </header>
              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                Menurut saya, kekuatan utama Starling terletak pada penggabungan
                layanan perbankan dan alat pengelolaan keuangan dalam satu
                aplikasi. Fitur seperti Spaces, pemantauan pengeluaran, dan
                integrasi perangkat lunak akuntansi dapat membantu nasabah
                pribadi maupun usaha kecil mengelola transaksi sehari-hari.
                Model digital juga memungkinkan layanan menjangkau nasabah tanpa
                bergantung pada jaringan kantor cabang.
              </p>
            </div>

            {/* Highlight Chips */}
            <div className="flex flex-wrap items-center gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                Spaces
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                Pemantauan Pengeluaran
              </span>
              <span className="px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface">
                Integrasi Akuntansi
              </span>
            </div>
          </article>

          {/* CARD 2: Opini Subjektif Callout (5 cols, warm editorial tint) */}
          <aside className="lg:col-span-5 bg-light-tertiary-container/65 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  rate_review
                </span>
                <h2 className="font-title text-title-lg text-light-on-tertiary-container">
                  Opini Subjektif
                </h2>
              </header>
              <p className="font-body text-body-lg text-light-on-tertiary-container text-pretty leading-relaxed">
                Secara subjektif, Starling merupakan contoh menarik tentang
                manfaat sekaligus risiko bank digital. Aplikasi yang praktis dan
                pertumbuhan yang cepat dapat meningkatkan kenyamanan nasabah,
                tetapi keduanya tidak otomatis menjamin tata kelola yang baik.
                Kualitas penyaringan nasabah, pencegahan penipuan, perlindungan
                data, dan kepatuhan harus berkembang seiring dengan skala
                layanan.
              </p>
            </div>
            <div className="flex items-center gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant">
              <span
                className="material-symbols-outlined text-title-md text-light-primary"
                aria-hidden="true"
              >
                verified_user
              </span>
              <span className="font-label text-label-sm text-light-on-tertiary-container">
                Inovasi harus sejalan dengan tata kelola &amp; kepatuhan
              </span>
            </div>
          </aside>

          {/* CARD 3: Kinerja Keuangan Grup FY2026 (Full 12 cols split with Visual Chart) */}
          <article className="lg:col-span-12 bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-7 flex flex-col gap-gutter-md">
              <header className="flex items-center gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <span
                  className="material-symbols-outlined text-title-lg text-light-secondary"
                  aria-hidden="true"
                >
                  analytics
                </span>
                <h2 className="font-title text-title-lg text-light-on-surface">
                  Kinerja Keuangan Grup FY2026
                </h2>
              </header>
              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                Kinerja grup memberi gambaran mengenai skala usahanya. Pada
                tahun buku yang berakhir 31 Maret 2026, Starling melaporkan 6,2
                juta akun pada platform grup, simpanan nasabah sebesar £12,7
                miliar, pendapatan £887,4 juta, dan laba sebelum pajak £217,1
                juta. Grup mencatat laba selama lima tahun berturut-turut.
                Namun, pendapatan dan laba sebelum pajaknya lebih rendah
                daripada tahun sebelumnya. Angka ini adalah angka tingkat grup,
                sehingga tidak semuanya hanya berasal dari kegiatan rekening
                Starling Bank di Inggris.{' '}
                <a
                  href="https://www.starlingbank.com/investors/2026/annual-report-2026/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary font-bold underline hover:text-light-primary"
                >
                  Ringkasan laporan tahunan 2026 Starling
                </a>{' '}
                dan{' '}
                <a
                  href="https://www.starlingbank.com/news/starling-delivers-fifth-year-of-profitability-and-accelerates-global-growth-strategy/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary font-bold underline hover:text-light-primary"
                >
                  pengumuman kinerja FY2026
                </a>{' '}
                memuat data tersebut.
              </p>
            </div>

            {/* Visual Proportional Chart */}
            <div className="lg:col-span-5 bg-light-surface-container-low/80 border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm pb-gutter-xs border-b border-light-outline-variant">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  Ringkasan Skala Keuangan FY2026
                </span>
                <span className="font-mono text-label-sm text-light-secondary tabular-nums">
                  Tingkat Grup
                </span>
              </div>

              <div className="flex flex-col gap-gutter-md">
                {chartBars.map((bar, idx) => (
                  <div key={bar.label} className="flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between font-body text-body-md">
                      <span className="text-light-on-surface">{bar.label}</span>
                      <span
                        className={`font-mono text-mono-md tabular-nums ${bar.textClass}`}
                      >
                        {bar.value}
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-light-surface border border-light-outline-variant/60 overflow-hidden">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{
                          width: `${bar.widthPct}%`,
                          transformOrigin: 'left',
                        }}
                        className={`h-full rounded-full ${bar.colorClass}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* CARD 4: Tantangan Pengelolaan Risiko & Denda FCA (6 cols) */}
          <article className="lg:col-span-6 bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-error"
                    aria-hidden="true"
                  >
                    gavel
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Tantangan Pengelolaan Risiko
                  </h2>
                </div>
                <span className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded bg-light-error-container text-light-on-error-container font-mono text-label-sm tabular-nums">
                  Denda FCA 2024 · £28.959.426
                </span>
              </header>
              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                Tantangan pentingnya adalah pengendalian kejahatan keuangan. FCA
                mendenda Starling £28.959.426 pada 2024 karena kelemahan dalam
                penyaringan sanksi keuangan dan pelanggaran ketentuan terkait
                pembukaan rekening bagi nasabah berisiko tinggi. FCA menyatakan
                bahwa sistem penyaringan otomatis Starling hanya memeriksa
                sebagian dari daftar sanksi yang seharusnya digunakan. FCA juga
                menyebutkan bahwa Starling telah menjalankan program perbaikan
                dan penguatan pengendalian.{' '}
                <a
                  href="https://www.fca.org.uk/news/press-releases/fca-fines-starling-bank-failings-financial-crime-systems-and-controls"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary font-bold underline hover:text-light-primary"
                >
                  Penjelasan FCA mengenai denda tersebut
                </a>{' '}
                menunjukkan bahwa pertumbuhan dan inovasi perlu berjalan bersama
                dengan pengawasan kepatuhan yang memadai.
              </p>
            </div>
          </article>

          {/* CARD 5: Batasan Layanan Nasabah Internasional (6 cols) */}
          <article className="lg:col-span-6 bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-md">
              <header className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-lg text-light-secondary"
                    aria-hidden="true"
                  >
                    public
                  </span>
                  <h2 className="font-title text-title-lg text-light-on-surface">
                    Batasan Nasabah Internasional
                  </h2>
                </div>
                <span className="inline-flex items-center justify-center px-gutter-sm py-gutter-xs rounded bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm tabular-nums">
                  FSCS · £120.000
                </span>
              </header>
              <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                Ada pula batasan bagi calon nasabah dari negara lain.
                Persyaratan rekening pribadi Starling menyebutkan bahwa pemohon
                harus tinggal di Inggris. Artinya, orang yang tinggal di
                Indonesia tidak dapat membuka rekening pribadi standar Starling
                hanya karena ingin menggunakan aplikasinya. Ini juga berarti
                perlindungan simpanannya berada dalam kerangka Inggris, bukan
                kerangka perlindungan simpanan Indonesia. Untuk simpanan yang
                memenuhi syarat, FSCS Inggris menetapkan perlindungan hingga
                £120.000 per orang per lembaga berizin.{' '}
                <a
                  href="https://help.starlingbank.com/personal/topics/setting-up-an-account/who-is-eligible-for-a-starling-bank-account/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary font-bold underline hover:text-light-primary"
                >
                  Ketentuan kelayakan rekening Starling
                </a>{' '}
                dan{' '}
                <a
                  href="https://www.fscs.org.uk/deposit-limit/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light-secondary font-bold underline hover:text-light-primary"
                >
                  informasi batas perlindungan FSCS
                </a>{' '}
                menjelaskan batasan tersebut.
              </p>
            </div>
          </article>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('teori')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Teori</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('kesimpulan-dan-saran')}
            className="group inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary shadow-[0_6px_16px_-4px_rgba(163,57,0,0.35)] hover:bg-light-primary-container hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">
              Lanjut ke Kesimpulan &amp; Saran
            </span>
            <span
              className="material-symbols-outlined text-title-md transition-transform duration-state-change group-hover:translate-x-1"
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
