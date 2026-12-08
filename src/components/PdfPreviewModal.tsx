import { useEffect, useState } from 'react';
import { PdfDocument } from '../data/caseStudyData';

interface PdfPreviewModalProps {
  document: PdfDocument | null;
  onClose: () => void;
}

export function PdfPreviewModal({ document, onClose }: PdfPreviewModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    if (!document) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [document, onClose]);

  if (!document) return null;

  const handleCopyCitation = async () => {
    try {
      await navigator.clipboard.writeText(document.citation);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-background/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-light-surface border border-light-outline-variant rounded-md shadow-xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex items-start justify-between gap-gutter-md">
          <div className="flex items-start gap-gutter-sm">
            <span
              className="material-symbols-outlined text-title-lg text-light-primary mt-0.5 shrink-0"
              aria-hidden="true"
            >
              picture_as_pdf
            </span>
            <div className="flex flex-col gap-gutter-xs">
              <h3 id="pdf-modal-title" className="font-headline text-headline-md text-light-on-surface">
                {document.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {document.authorYear} · {document.publisher} · {document.pages}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau dokumen"
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change ease-state-change shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary">
              Subjudul Dokumen
            </span>
            <p className="font-title text-title-md text-light-on-surface">
              {document.subtitle}
            </p>
          </div>

          <div className="bg-light-tertiary-container/45 border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-tertiary">
              Ringkasan Konteks Studi Kasus
            </span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {document.excerpt}
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-light-on-surface-variant">
              Poin Utama Referensi
            </span>
            <ul className="flex flex-col gap-gutter-sm">
              {document.keyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-gutter-sm font-body text-body-md text-light-on-surface"
                >
                  <span className="font-mono text-label-sm text-light-secondary mt-1 tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm text-light-on-surface-variant">
                Sitasi Akademik
              </span>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded border border-light-outline-variant bg-light-surface hover:bg-light-surface-container font-label text-label-sm text-light-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'Sitasi Disalin' : 'Salin Sitasi'}</span>
              </button>
            </div>
            <p className="font-mono text-label-sm text-light-on-surface-variant bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-sm">
              {document.citation}
            </p>
          </div>
        </div>

        <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-t border-light-outline-variant flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            Tutup Pratinjau
          </button>
        </div>
      </div>
    </div>
  );
}
