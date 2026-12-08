import { motion } from 'motion/react';
import {
  HERO_BG_IMAGE,
  TEAM_MEMBERS,
  ViewId,
} from '../../data/caseStudyData';
import { BackgroundBackdrop } from '../BackgroundBackdrop';

interface JudulViewProps {
  onSelectView: (view: ViewId) => void;
}

export function JudulView({ onSelectView }: JudulViewProps) {
  return (
    <section
      id="judul"
      className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-light-surface text-light-on-surface"
    >
      <BackgroundBackdrop
        src={HERO_BG_IMAGE}
        alt="Kantor modern Starling Bank sebagai latar belakang studi kasus"
        scrimClassName="bg-gradient-to-r from-light-surface via-light-surface/92 to-light-surface/35"
      />

      {/* Subtle warm editorial corner glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-light-primary/8 blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-gutter-md md:px-gutter-xl py-section w-full flex flex-col gap-gutter-xl">
        <div className="max-w-4xl flex flex-col gap-gutter-lg">
          <div
            aria-hidden="true"
            className="w-16 h-1 rounded-full bg-gradient-to-r from-light-primary to-light-secondary"
          />

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            Starling Bank sebagai Bank Digital dari Inggris: Layanan, Kinerja,
            dan Tantangan Pengelolaan Risiko
          </h1>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onSelectView('pendahuluan')}
              className="group inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-light-primary text-light-on-primary shadow-[0_8px_20px_-4px_rgba(163,57,0,0.4)] hover:bg-light-primary-container hover:shadow-[0_10px_24px_-4px_rgba(163,57,0,0.5)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-all duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="font-label text-label-lg">
                Mulai Membaca: Pendahuluan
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

        {/* Anggota Kelompok */}
        <div className="pt-gutter-lg border-t border-light-outline-variant/80 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-sm tracking-wider text-light-on-surface-variant">
            ANGGOTA KELOMPOK
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md">
            {TEAM_MEMBERS.map((member, index) => (
              <motion.div
                key={member.nim}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-light-surface/90 backdrop-blur-md border border-light-outline-variant hover:border-light-primary rounded-md p-gutter-md shadow-[0_6px_24px_rgba(38,24,19,0.06)] hover:shadow-[0_10px_28px_rgba(163,57,0,0.1)] hover:-translate-y-0.5 flex flex-col gap-gutter-xs transition-all duration-state-change ease-state-change"
              >
                <div
                  aria-hidden="true"
                  className="w-8 h-0.5 rounded-full bg-light-primary/60 mb-1"
                />
                <span className="font-title text-title-md text-light-on-surface">
                  {member.name}
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {member.nim}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
