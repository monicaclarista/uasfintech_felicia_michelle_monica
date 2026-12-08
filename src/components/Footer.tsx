import { ViewId } from '../data/caseStudyData';

interface FooterProps {
  onSelectView: (view: ViewId) => void;
}

export function Footer({ onSelectView }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-gutter-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-md">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Materi Akademik Studi Kasus: Starling Bank sebagai Bank Digital dari Inggris
        </p>
        <button
          type="button"
          onClick={() => onSelectView('judul')}
          className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded px-gutter-xs py-gutter-xs cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_upward
          </span>
          <span>Ke Halaman Judul</span>
        </button>
      </div>
    </footer>
  );
}
