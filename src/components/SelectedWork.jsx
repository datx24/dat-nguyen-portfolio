import React, { useState, useMemo, useRef, forwardRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowUpRight, Plus, VolumeX } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolioData';
import { Reveal, HairlineRule } from './Reveal';

const EASE_CINEMA = [0.22, 1, 0.36, 1];

function getGridClasses(layout, indexInFiltered) {
  if (layout === 'vertical-lead') return 'md:col-span-6 lg:col-span-6';
  if (layout === 'vertical-offset') return 'md:col-span-6 lg:col-span-5 lg:col-start-8 md:mt-24';
  if (layout === 'vertical-feature-lower') return 'md:col-span-6 lg:col-span-6 lg:col-start-2';
  if (layout === 'editorial-side-slot') return 'md:col-span-6 lg:col-span-4 lg:col-start-9 md:mt-24';
  if (layout === 'editorial-full') return 'md:col-span-12';
  return indexInFiltered % 2 === 0 ? 'md:col-span-6' : 'md:col-span-6';
}

function getAspectClasses(layout) {
  if (layout === 'vertical-lead') return 'aspect-[9/14] sm:aspect-[4/5]';
  if (layout === 'vertical-offset') return 'aspect-[9/15] sm:aspect-[3/4]';
  if (layout === 'vertical-feature-lower') return 'aspect-[9/14] sm:aspect-[4/5]';
  if (layout === 'editorial-side-slot') return 'aspect-[4/3] sm:aspect-[4/5]';
  if (layout === 'editorial-full') return 'aspect-[16/7] md:aspect-[21/6]';
  return 'aspect-[16/10]';
}

const VideoPreviewCard = forwardRef(function VideoPreviewCard(
  { item, gridCols, aspectClass, onOpenVideo },
  ref
) {
  const videoRef = useRef(null);
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseEnter = () => {
    setIsHovering(true);
    const el = videoRef.current;
    if (el) {
      el.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
    const el = videoRef.current;
    if (el) {
      el.pause();
    }
  };

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ duration: 0.65, ease: EASE_CINEMA }}
      className={`${gridCols} group`}
    >
      {/* Native MP4 Video Preview Frame */}
      <button
        type="button"
        onClick={() => onOpenVideo(item)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        aria-label={`Watch ${item.title} with sound`}
        className="block w-full text-left focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
      >
        <div
          className={`relative ${aspectClass} w-full overflow-hidden bg-[#191A17] border border-[#F2F0EA]/10`}
        >
          <video
            ref={videoRef}
            src={item.videoSrc}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
            className="w-full h-full object-cover object-center transition-transform duration-1000 ease-cinema group-hover:scale-[1.03]"
          />

          {/* Subtle editorial vignette for legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111210]/85 via-transparent to-[#111210]/30 transition-opacity duration-500" />

          {/* Top badges */}
          <div className="absolute top-4 left-4 sm:top-6 sm:left-6 right-4 sm:right-6 flex items-center justify-between gap-2">
            <span className="whitespace-nowrap shrink-0 text-[11px] uppercase tracking-[0.22em] text-[#F2F0EA] bg-[#111210]/75 px-3 py-1.5 border border-[#F2F0EA]/15">
              DEMO {item.index}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#F2F0EA]/85 bg-[#111210]/75 px-2.5 sm:px-3 py-1.5 truncate">
              <VolumeX className="w-3 h-3 text-[#C6A879] shrink-0" />
              <span className="truncate">{item.format}</span>
            </span>
          </div>

          {/* Bottom watch bar */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#F2F0EA]">
              <span
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors duration-300 ${
                  isHovering
                    ? 'bg-[#C6A879] border-[#C6A879] text-[#111210]'
                    : 'border-[#F2F0EA]/55 bg-[#111210]/60 text-[#F2F0EA]'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </span>
              <span className="group-hover:text-[#C6A879] transition-colors duration-300">
                Watch Full Video
              </span>
            </span>

            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.18em] text-[#F2F0EA]/75">
              With Sound
            </span>
          </div>
        </div>
      </button>

      {/* Editorial Caption Block */}
      <div className="mt-5 sm:mt-6 flex flex-col gap-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A879]">{item.category}</p>
          {item.videoUrl && (
            <a
              href={item.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#A5A59D] hover:text-[#F2F0EA] transition-colors"
            >
              <span>Facebook Post</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          )}
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-normal tracking-[-0.015em] text-[#F2F0EA]">
          <button
            type="button"
            onClick={() => onOpenVideo(item)}
            className="text-left hover:text-[#C6A879] transition-colors duration-300 focus:outline-none"
          >
            {item.title}
          </button>
        </h3>

        <p className="text-sm text-[#A5A59D] font-light leading-relaxed max-w-xl">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
});

export default function SelectedWork({ onOpenVideo, onCommissionCategory }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter(
      (item) =>
        item.category === activeCategory ||
        (Array.isArray(item.categories) && item.categories.includes(activeCategory))
    );
  }, [activeCategory]);

  return (
    <section id="work" className="py-24 md:py-36 px-6 sm:px-10 lg:px-14">
      <div className="max-w-[1360px] mx-auto">
        {/* Section Header */}
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A879]">
                02 / Selected Work
              </p>
              <h2 className="mt-4 font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-[-0.025em] text-[#F2F0EA] leading-[1.08]">
                Visual demonstrations across{' '}
                <span className="font-serif italic text-[#C6A879]">formats &amp; genres.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#A5A59D] font-light leading-relaxed max-w-md lg:ml-auto">
                Click any demonstration to watch in full cinema view with audio, or browse
                clearly labeled archive slots ready for future releases.
              </p>
            </div>
          </div>
        </Reveal>

        <HairlineRule />

        {/* Category Filter Strip */}
        <Reveal delay={0.08}>
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="mt-8 mb-14 md:mb-20 flex flex-wrap items-center gap-x-6 sm:gap-x-7 gap-y-3.5"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-1.5 text-[11px] sm:text-xs uppercase tracking-[0.16em] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879] ${
                    isSelected ? 'text-[#F2F0EA]' : 'text-[#A5A59D] hover:text-[#F2F0EA]'
                  }`}
                >
                  {category}
                  {isSelected && (
                    <motion.span
                      layoutId="work-filter-underline"
                      transition={{ duration: 0.4, ease: EASE_CINEMA }}
                      className="absolute left-0 right-0 bottom-0 h-px bg-[#C6A879]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Asymmetric Editorial Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-16 md:gap-y-24 items-start"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const gridCols = getGridClasses(item.layout, idx);
              const aspectClass = getAspectClasses(item.layout);

              if (item.isPlaceholder) {
                return (
                  <motion.article
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.6, ease: EASE_CINEMA }}
                    className={`${gridCols} group`}
                  >
                    <div
                      className={`relative ${aspectClass} w-full bg-[#191A17] border border-dashed border-[#F2F0EA]/16 p-6 sm:p-8 flex flex-col justify-between transition-colors duration-500 hover:border-[#C6A879]/50`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[11px] uppercase tracking-[0.22em] text-[#C6A879]">
                          {item.index} / Placeholder Slot
                        </span>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#A5A59D] border border-[#F2F0EA]/12 px-2.5 py-1">
                          Ready to Replace
                        </span>
                      </div>

                      <div className="my-auto py-6">
                        <p className="font-serif italic text-lg sm:text-xl text-[#F2F0EA]/75">
                          Reserved for {item.category}
                        </p>
                        <p className="mt-2 text-xs sm:text-sm text-[#A5A59D] font-light max-w-lg leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F2F0EA]/10">
                        <span className="text-[11px] uppercase tracking-[0.16em] text-[#A5A59D]">
                          {item.categories.join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => onCommissionCategory(item.category)}
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C6A879] hover:text-[#F2F0EA] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Commission This Category</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              }

              return (
                <VideoPreviewCard
                  key={item.id}
                  item={item}
                  gridCols={gridCols}
                  aspectClass={aspectClass}
                  onOpenVideo={onOpenVideo}
                />
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
