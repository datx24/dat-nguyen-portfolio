import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Play } from 'lucide-react';
import { ASSETS, CREATOR, PORTFOLIO_ITEMS } from '../data/portfolioData';

const EASE_CINEMA = [0.22, 1, 0.36, 1];

export default function Hero({ onNavigate, onOpenVideo }) {
  const featuredDemos = PORTFOLIO_ITEMS.filter((item) => !item.isPlaceholder && item.videoSrc);

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-20 md:pt-36 md:pb-28 px-6 sm:px-10 lg:px-14 flex flex-col justify-between"
    >
      <div className="max-w-[1360px] w-full mx-auto">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_CINEMA }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 md:pb-12 border-b border-[#F2F0EA]/10"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.24em] text-[#C6A879]">
            {CREATOR.label}
          </p>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#A5A59D]">
            Commercial · Narrative · Social
          </p>
        </motion.div>

        {/* Main Typographic Lockup */}
        <div className="pt-10 md:pt-14 pb-12 md:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: EASE_CINEMA }}
              className="font-display font-light text-[#F2F0EA] tracking-[-0.02em] [word-spacing:0.08em] leading-[0.94] text-[clamp(3.15rem,8.4vw,7.4rem)]"
            >
              {CREATOR.name}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: EASE_CINEMA }}
              className="mt-5 md:mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-2"
            >
              <span className="font-display text-sm sm:text-base md:text-lg tracking-[0.24em] font-normal text-[#F2F0EA]/90 uppercase">
                {CREATOR.subheading}
              </span>
              <span className="hidden sm:inline-block w-8 h-px bg-[#C6A879]/60 self-center" />
              <span className="font-serif italic text-base sm:text-lg text-[#C6A879]">
                {CREATOR.tagline}
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32, ease: EASE_CINEMA }}
            className="lg:col-span-4 flex flex-col justify-end lg:pb-1"
          >
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#A5A59D] font-light max-w-md">
              Creating visual stories, cinematic experiences, and engaging content for brands,
              businesses, and creative projects.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F2F0EA] text-[#111210] text-xs uppercase tracking-[0.18em] font-medium hover:bg-[#C6A879] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="w-3.5 h-3.5" strokeWidth={1.8} />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-[#F2F0EA]/25 text-[#F2F0EA] text-xs uppercase tracking-[0.18em] font-normal hover:border-[#C6A879] hover:text-[#C6A879] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
              >
                Let&apos;s Talk
              </button>
            </div>
          </motion.div>
        </div>

        {/* Composed Cinematic Preview Frame with Quick Watch for Demo 01 & Demo 02 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4, ease: EASE_CINEMA }}
          className="relative group overflow-hidden bg-[#191A17] border border-[#F2F0EA]/10"
        >
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
            <img
              src={ASSETS.heroStill}
              alt="Cinematic architectural light frame representing Dat Nguyen's visual direction"
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-cinema group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111210]/85 via-[#111210]/20 to-transparent" />

            {/* Subtle Film Frame Bar */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 md:p-9 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
              <div>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#C6A879]">
                  Featured Screening · Direct Playback
                </p>
                <p className="mt-1.5 font-display text-base sm:text-xl font-normal text-[#F2F0EA]">
                  Watch Official AI Video Demonstrations
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                {featuredDemos.map((demo) => (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => onOpenVideo(demo)}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#111210]/75 border border-[#F2F0EA]/30 text-xs uppercase tracking-[0.18em] text-[#F2F0EA] hover:border-[#C6A879] hover:bg-[#C6A879] hover:text-[#111210] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Demo {demo.index}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
