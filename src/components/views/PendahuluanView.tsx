import { SECTION_BG_IMAGE, ViewId } from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface PendahuluanViewProps {
  onSelectView: (view: ViewId) => void;
}

export function PendahuluanView({ onSelectView }: PendahuluanViewProps) {
  return (
    <section
      id="pendahuluan"
      className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={SECTION_BG_IMAGE}
        alt="Latar belakang arsitektur cerah untuk bagian pendahuluan studi kasus"
        scrimClassName="bg-gradient-to-b from-light-surface/95 via-light-surface/85 to-light-surface-container-low/95"
      />

      <div className="relative z-10 border-b border-light-outline-variant bg-light-surface/80 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-primary tracking-wider">
              BAGIAN 01
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Pendahuluan / Latar Belakang Studi Kasus
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-xs font-label text-label-sm">
            <span className="px-gutter-md py-gutter-xs rounded-md bg-light-tertiary-container text-light-on-tertiary-container border border-light-outline-variant">
              Bank Digital Inggris
            </span>
            <span className="px-gutter-md py-gutter-xs rounded-md bg-light-secondary-container text-light-on-secondary-container">
              Tata Kelola &amp; Risiko
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-xl flex flex-col gap-gutter-xl">
        <article className="bg-light-surface/95 backdrop-blur-md border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl shadow-[0_12px_36px_rgba(38,24,19,0.06)] flex flex-col gap-gutter-md">
          <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
            Perkembangan teknologi mengubah cara masyarakat mengakses layanan
            keuangan. Salah satu contohnya adalah bank digital, yang
            mengandalkan aplikasi dan layanan daring agar nasabah dapat
            melakukan kegiatan perbankan tanpa harus selalu datang ke kantor
            cabang. Starling Bank merupakan contoh bank digital yang berkembang
            di Inggris. Bank ini menyediakan rekening pribadi dan bisnis melalui
            aplikasi, serta mengembangkan teknologi perbankan untuk digunakan
            oleh lembaga keuangan lain.
          </p>

          <p className="font-body text-body-lg text-light-on-surface text-pretty max-w-prose">
            Starling menarik untuk dikaji karena pertumbuhannya disertai kinerja
            keuangan yang tetap menghasilkan laba, tetapi juga menghadapi
            masalah dalam pengawasan kejahatan keuangan. Kasus ini dapat
            membantu menunjukkan bahwa kemudahan layanan digital perlu didukung
            tata kelola, pengendalian risiko, dan kepatuhan terhadap aturan yang
            kuat.
          </p>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <button
            type="button"
            onClick={() => onSelectView('judul')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              arrow_back
            </span>
            <span>Kembali ke Judul</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectView('teori')}
            className="group inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary shadow-[0_6px_16px_-4px_rgba(163,57,0,0.35)] hover:bg-light-primary-container hover:-translate-y-0.5 transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="font-label text-label-lg">Lanjut ke Teori</span>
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
