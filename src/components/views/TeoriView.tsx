import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  PdfDocument,
  SECTION_BG_IMAGE,
  TEORI_1_PDFS,
  TEORI_2_PDFS,
  TIMELINE_MILESTONES,
  ViewId,
} from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface TeoriViewProps {
  onSelectView: (view: ViewId) => void;
  onOpenPdf: (doc: PdfDocument) => void;
}

export function TeoriView({ onSelectView, onOpenPdf }: TeoriViewProps) {
  const [teori1Open, setTeori1Open] = useState(false);
  const [teori2Open, setTeori2Open] = useState(false);

  const milestoneStyleMap = {
    primary: {
      border: 'border-light-primary',
      dot: 'bg-light-primary',
      badge: 'bg-light-primary text-light-on-primary',
    },
    secondary: {
      border: 'border-light-secondary',
      dot: 'bg-light-secondary',
      badge: 'bg-light-secondary text-light-on-secondary',
    },
    tertiary: {
      border: 'border-light-tertiary',
      dot: 'bg-light-tertiary',
      badge: 'bg-light-tertiary text-light-on-tertiary',
    },
    success: {
      border: 'border-success',
      dot: 'bg-success',
      badge: 'bg-success text-light-on-primary',
    },
  };

  return (
    <section
      id="teori"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        alt="Latar belakang arsitektur cerah untuk bagian teori studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/90 to-light-surface-container-low/95"
      />

      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/85 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xs">
          <span className="font-label text-label-lg text-light-primary tracking-wider">
            BAGIAN 02
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-secondary text-balance">
            Landasan Teori dan Profil Institusi
          </h1>
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-lg">
        {/* BARIS TEORI I + MENU VIEW PDF DI SEBELAHNYA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* KOTAK DROPDOWN 1: TEORI I */}
          <div
            className={`${
              teori1Open ? 'lg:col-span-8' : 'lg:col-span-12'
            } bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md shadow-[0_10px_30px_rgba(38,24,19,0.05)] overflow-hidden transition-all duration-surface-enter`}
          >
            <button
              type="button"
              onClick={() => setTeori1Open((prev) => !prev)}
              aria-expanded={teori1Open}
              aria-controls="teori-1-content"
              className="w-full px-gutter-lg md:px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low/80 transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="flex items-center gap-gutter-md">
                <span className="px-gutter-sm py-gutter-xs rounded bg-light-primary text-light-on-primary font-mono text-label-sm shrink-0 shadow-sm">
                  TEORI I
                </span>
                <span className="font-headline text-headline-md text-light-on-surface">
                  Bank Digital
                </span>
              </div>
              <span
                className={`material-symbols-outlined text-title-lg text-light-primary transition-transform duration-state-change ease-state-change ${
                  teori1Open ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            <AnimatePresence initial={false}>
              {teori1Open && (
                <motion.div
                  id="teori-1-content"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-light-outline-variant px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg"
                >
                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Perkembangan teknologi digital mendorong munculnya neobank
                      sebagai model perbankan yang menyediakan layanan keuangan
                      sepenuhnya secara online. Menurut Temelkov (2022), neobank
                      menjalankan aktivitas perbankan tanpa kantor fisik dengan
                      memanfaatkan aplikasi seluler maupun desktop sebagai sarana
                      interaksi dengan nasabah. Model ini menawarkan keunggulan
                      berupa kemudahan akses, proses layanan yang lebih cepat,
                      biaya operasional yang efisien, dan pengalaman pengguna
                      yang berorientasi pada kebutuhan nasabah. Temelkov juga
                      mencantumkan Starling Bank sebagai salah satu neobank asal
                      Inggris yang didirikan pada tahun 2014. Kehadiran Starling
                      Bank menunjukkan penerapan model perbankan digital yang
                      berkembang seiring perubahan kebutuhan masyarakat. Untuk
                      memahami latar belakang pembentukan bank tersebut,
                      pengalaman pendirinya menjadi salah satu aspek yang relevan
                      untuk dibahas.
                    </p>
                  </article>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Latar belakang pendirian Starling Bank dijelaskan oleh
                      Anne Boden dalam bukunya Banking On It: How I Disrupted an
                      Industry and Changed the Way We Manage Our Money For Ever
                      (2021). Boden menceritakan pengalamannya di industri
                      perbankan konvensional yang memperlihatkan adanya proses
                      layanan yang kurang efisien dan belum sepenuhnya
                      berorientasi pada nasabah. Salah satu upaya perbaikan yang
                      pernah dilakukannya adalah melalui inisiatif Process
                      Reinvention di AIB. Inisiatif tersebut menyederhanakan
                      proses perbankan melalui teknologi digital, termasuk
                      pembukaan rekening dan pengajuan kredit secara online.
                      Pengalaman tersebut membentuk pandangannya bahwa teknologi
                      dapat meningkatkan efisiensi layanan sekaligus memperbaiki
                      pengalaman nasabah. Pemikiran inilah yang kemudian menjadi
                      salah satu landasan dalam membangun Starling Bank sebagai
                      bank digital.
                    </p>
                  </article>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Gagasan tersebut diwujudkan melalui penerapan teknologi
                      digital dalam operasional Starling Bank, sebagaimana
                      dijelaskan oleh Citterio, Marques, dan Tanda (2025).
                      Penelitian tersebut menyebutkan bahwa Starling Bank
                      menyediakan layanan perbankan bagi nasabah individu maupun
                      usaha kecil dan menengah (UKM). Infrastruktur
                      operasionalnya menggunakan sistem berbasis cloud melalui
                      Amazon Web Services (AWS), sedangkan analisis data
                      berbasis AI dan Machine Learning memanfaatkan Google
                      BigQuery. Starling Bank juga menerapkan Open Banking API
                      untuk mengintegrasikan layanan dengan mitra seperti
                      Moneybox, SumUp, Currencycloud, dan Vitesse. Integrasi
                      tersebut mendukung penyediaan layanan investasi,
                      pembayaran pedagang, pembayaran internasional, serta
                      layanan perbendaharaan. Penggunaan teknologi tersebut
                      memperlihatkan bagaimana Starling Bank mengembangkan
                      layanan perbankan melalui infrastruktur digital dan
                      kolaborasi dengan penyedia layanan keuangan lainnya.
                    </p>
                  </article>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-sm hover:border-light-primary/40 transition-colors">
                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Selain teknologi yang digunakan dalam operasionalnya,
                      pembangunan infrastruktur sistem Starling Bank juga
                      dibahas dalam buku Cloud Native Transformation: Practical
                      Patterns for Innovation karya Reznik, Dobson, dan Gienow
                      (2019). Khususnya pada Bab 14 berjudul Building a Bank in
                      a Year: Starling Bank Case Study, yang ditulis oleh Greg
                      Hawkins, mantan CTO Starling Bank periode 2016–2018. Bab
                      tersebut menjelaskan pembangunan sistem perbankan
                      Starling dari awal dengan pendekatan cloud-native.
                      Starling mengembangkan sistem perbankan secara menyeluruh
                      (full-stack banking system) dan menjalankan
                      infrastrukturnya sepenuhnya melalui cloud. Pembahasannya
                      mencakup arsitektur sistem, pengembangan aplikasi,
                      continuous delivery, pendekatan You Build It, You Run It,
                      serta resilient architecture. Hal ini menunjukkan bahwa
                      penerapan teknologi Starling Bank tidak hanya berfokus
                      pada layanan digital, tetapi juga pada pembangunan dan
                      pengelolaan infrastruktur sistem secara terintegrasi.
                    </p>
                  </article>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* MENU VIEW PDF DI SEBELAH KOTAK TEORI I */}
          <AnimatePresence>
            {teori1Open && (
              <motion.aside
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Menu View PDF"
                className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface/95 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                  <div className="flex items-center gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary"
                      aria-hidden="true"
                    >
                      picture_as_pdf
                    </span>
                    <h2 className="font-title text-title-md text-light-on-surface">
                      View PDF
                    </h2>
                  </div>
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    2 Dokumen
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {TEORI_1_PDFS.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => onOpenPdf(doc)}
                      className="group w-full text-left p-gutter-md rounded-md border border-light-outline-variant bg-light-tertiary-container/55 hover:bg-light-tertiary-container/90 hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change ease-state-change flex items-center justify-between gap-gutter-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-title text-title-md text-light-primary">
                          {doc.title}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {doc.authorYear} · {doc.pages}
                        </span>
                      </div>
                      <span
                        className="material-symbols-outlined text-title-md text-light-tertiary shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </button>
                  ))}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>

        {/* BARIS TEORI II + MENU VIEW PDF DI SEBELAHNYA */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
          {/* KOTAK DROPDOWN 2: TEORI II */}
          <div
            className={`${
              teori2Open ? 'lg:col-span-8' : 'lg:col-span-12'
            } bg-light-surface/92 backdrop-blur-md border border-light-outline-variant rounded-md shadow-[0_10px_30px_rgba(38,24,19,0.05)] overflow-hidden transition-all duration-surface-enter`}
          >
            <button
              type="button"
              onClick={() => setTeori2Open((prev) => !prev)}
              aria-expanded={teori2Open}
              aria-controls="teori-2-content"
              className="w-full px-gutter-lg md:px-gutter-xl py-gutter-lg flex items-center justify-between gap-gutter-md text-left hover:bg-light-surface-container-low/80 transition-colors duration-state-change ease-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <div className="flex items-center gap-gutter-md">
                <span className="px-gutter-sm py-gutter-xs rounded bg-light-secondary text-light-on-secondary font-mono text-label-sm shrink-0 shadow-sm">
                  TEORI II
                </span>
                <span className="font-headline text-headline-md text-light-on-surface">
                  Sejarah Perusahaan
                </span>
              </div>
              <span
                className={`material-symbols-outlined text-title-lg text-light-secondary transition-transform duration-state-change ease-state-change ${
                  teori2Open ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            <AnimatePresence initial={false}>
              {teori2Open && (
                <motion.div
                  id="teori-2-content"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="border-t border-light-outline-variant px-gutter-lg md:px-gutter-xl py-gutter-lg flex flex-col gap-gutter-lg"
                >
                  {/* Milestone Timeline (Grafis Terbuka) */}
                  <div className="py-gutter-sm flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        Profil dan Sejarah Starling Bank · Linimasa Pendirian
                      </span>
                      <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                        2014 – 2018
                      </span>
                    </div>
                    <div className="relative">
                      {/* Horizontal gradient track on desktop */}
                      <div
                        className="hidden lg:block absolute top-3.5 left-3.5 right-3.5 h-0.5 bg-gradient-to-r from-light-primary via-light-secondary to-success opacity-50"
                        aria-hidden="true"
                      />
                      <ol className="relative flex flex-col gap-gutter-md border-l-2 border-light-outline-variant pl-gutter-lg ml-3 lg:ml-0 lg:pl-0 lg:border-l-0 lg:grid lg:grid-cols-4 lg:gap-gutter-md">
                        {TIMELINE_MILESTONES.map((item) => {
                          const styles = milestoneStyleMap[item.accent];
                          return (
                            <li
                              key={item.year}
                              className="relative flex flex-col gap-gutter-xs"
                            >
                              <div className="flex items-center gap-gutter-sm">
                                <span
                                  className={`absolute -left-[calc(1.5rem+9px)] lg:static w-7 h-7 rounded-full bg-light-surface border-2 ${styles.border} flex items-center justify-center shrink-0 z-10 shadow-sm`}
                                  aria-hidden="true"
                                >
                                  <span
                                    className={`w-2.5 h-2.5 rounded-full ${styles.dot}`}
                                  />
                                </span>
                                <span
                                  className={`px-gutter-sm py-gutter-xs rounded ${styles.badge} font-mono text-label-sm tabular-nums whitespace-nowrap`}
                                >
                                  {item.year}
                                </span>
                              </div>
                              <p className="font-body text-body-md text-light-on-surface pt-gutter-xs">
                                {item.description}
                              </p>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  </div>

                  <article className="bg-light-surface-container-low/90 border border-light-outline-variant/80 rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Starling Bank adalah bank digital yang beroperasi di
                      Inggris. Perusahaan ini didirikan pada 2014 oleh Anne
                      Boden. Starling memperoleh izin perbankan pada Juli 2016,
                      meluncurkan rekening pribadi melalui aplikasi pada Mei
                      2017, lalu meluncurkan rekening bisnis pada Maret 2018.
                      Informasi tersebut dirangkum di{' '}
                      <a
                        href="https://www.starlingbank.com/media/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-light-secondary font-bold underline hover:text-light-primary"
                      >
                        ruang berita resmi Starling
                      </a>
                      .
                    </p>

                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Starling Bank Limited berwenang beroperasi di bawah
                      Prudential Regulation Authority (PRA) dan diatur oleh PRA
                      serta Financial Conduct Authority (FCA). Dengan demikian,
                      Starling bukan sekadar perusahaan teknologi yang
                      menyediakan aplikasi pembayaran, melainkan bank berizin di
                      Inggris.{' '}
                      <a
                        href="https://www.starlingbank.com/legal/account/fscs-protection/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-light-secondary font-bold underline hover:text-light-primary"
                      >
                        Informasi perlindungan simpanan Starling
                      </a>{' '}
                      mencantumkan status pengaturannya.
                    </p>

                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Layanan Starling mencakup rekening giro pribadi, bisnis,
                      dan gabungan; rekening tabungan tertentu; serta fitur dalam
                      aplikasi untuk mengatur anggaran dan memisahkan dana ke
                      dalam “Spaces”. Starling juga menyediakan layanan
                      Marketplace yang menghubungkan rekening bisnis dengan
                      perangkat lunak akuntansi dan layanan pembayaran.{' '}
                      <a
                        href="https://www.starlingbank.com/current-account/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-light-secondary font-bold underline hover:text-light-primary"
                      >
                        Halaman rekening Starling
                      </a>{' '}
                      dan{' '}
                      <a
                        href="https://www.starlingbank.com/business-account/marketplace-for-businesses/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-light-secondary font-bold underline hover:text-light-primary"
                      >
                        halaman Business Marketplace
                      </a>{' '}
                      menjelaskan beberapa fitur tersebut.
                    </p>

                    <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose leading-relaxed">
                      Selain layanan perbankan di Inggris, grup Starling
                      menawarkan platform teknologi perbankan bernama Engine by
                      Starling kepada bank lain sebagai layanan perangkat lunak.
                      Karena itu, sebagian angka kinerja perusahaan mencakup
                      kegiatan grup yang lebih luas daripada rekening nasabah
                      bank Inggris saja.
                    </p>
                  </article>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* MENU VIEW PDF DI SEBELAH KOTAK TEORI II */}
          <AnimatePresence>
            {teori2Open && (
              <motion.aside
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Menu View PDF Teori II"
                className="lg:col-span-4 lg:sticky lg:top-24 bg-light-surface/95 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg shadow-[0_10px_30px_rgba(38,24,19,0.05)] flex flex-col gap-gutter-md"
              >
                <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-outline-variant">
                  <div className="flex items-center gap-gutter-xs">
                    <span
                      className="material-symbols-outlined text-title-md text-light-secondary"
                      aria-hidden="true"
                    >
                      picture_as_pdf
                    </span>
                    <h2 className="font-title text-title-md text-light-on-surface">
                      View PDF
                    </h2>
                  </div>
                  <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                    2 Dokumen
                  </span>
                </div>

                <div className="flex flex-col gap-gutter-sm">
                  {TEORI_2_PDFS.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => onOpenPdf(doc)}
                      className="group w-full text-left p-gutter-md rounded-md border border-light-outline-variant bg-light-tertiary-container/55 hover:bg-light-tertiary-container/90 hover:border-light-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change ease-state-change flex items-center justify-between gap-gutter-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                    >
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-title text-title-md text-light-primary">
                          {doc.title}
                        </span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          {doc.authorYear} · {doc.pages}
                        </span>
                      </div>
                      <span
                        className="material-symbols-outlined text-title-md text-light-tertiary shrink-0 transition-transform duration-state-change group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </button>
                  ))}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('pendahuluan')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Pendahuluan</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('pembahasan')}
            className="group inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary shadow-[0_6px_16px_-4px_rgba(163,57,0,0.35)] hover:bg-light-primary-container hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">
              Lanjut ke Pembahasan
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
