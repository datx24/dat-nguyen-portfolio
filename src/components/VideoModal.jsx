import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowUpRight, Copy, ChevronLeft, ChevronRight } from 'lucide-react';

export default function VideoModal({ video, videos = [], onSelectVideo, onClose, onCopyLink }) {
  useEffect(() => {
    if (!video) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [video, onClose]);

  const playableVideos = videos.filter((v) => !v.isPlaceholder && v.videoSrc);
  const currentIndex = video ? playableVideos.findIndex((v) => v.id === video.id) : -1;
  const hasMultiple = playableVideos.length > 1;

  const handleStep = (direction) => {
    if (!hasMultiple || currentIndex === -1) return;
    const nextIndex = (currentIndex + direction + playableVideos.length) % playableVideos.length;
    onSelectVideo(playableVideos[nextIndex]);
  };

  const isVertical = video?.orientation === 'vertical';

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6 bg-[#111210]/95"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#191A17] border border-[#F2F0EA]/15 overflow-hidden max-h-[94vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[#F2F0EA]/10 shrink-0">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A879]">
                  DEMO {video.index} · {video.category} · {video.format}
                </p>
                <h3
                  id="video-modal-title"
                  className="mt-1 font-display text-base sm:text-xl font-normal text-[#F2F0EA]"
                >
                  {video.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {hasMultiple && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleStep(-1)}
                      aria-label="Previous video"
                      className="w-9 h-9 flex items-center justify-center border border-[#F2F0EA]/15 text-[#F2F0EA] hover:border-[#C6A879] hover:text-[#C6A879] transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStep(1)}
                      aria-label="Next video"
                      className="w-9 h-9 flex items-center justify-center border border-[#F2F0EA]/15 text-[#F2F0EA] hover:border-[#C6A879] hover:text-[#C6A879] transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close video player"
                  className="w-9 h-9 flex items-center justify-center border border-[#F2F0EA]/15 text-[#F2F0EA] hover:border-[#C6A879] hover:text-[#C6A879] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Native HTML5 Cinema Player */}
            <div className="bg-[#0B0C0A] flex items-center justify-center p-3 sm:p-5 overflow-hidden flex-1 min-h-0">
              {video.videoSrc ? (
                <video
                  key={video.id}
                  src={video.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  className={
                    isVertical
                      ? 'max-h-[68vh] w-auto max-w-full aspect-[9/16] bg-black border border-[#F2F0EA]/10'
                      : 'w-full max-h-[68vh] aspect-video bg-black border border-[#F2F0EA]/10'
                  }
                />
              ) : null}
            </div>

            {/* Footer Details & External Source */}
            <div className="px-5 sm:px-7 py-4 border-t border-[#F2F0EA]/10 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <p className="text-xs text-[#A5A59D] font-light max-w-lg leading-relaxed">
                {video.description}
              </p>

              {video.videoUrl && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onCopyLink(video.videoUrl, 'Facebook link copied')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#F2F0EA]/15 text-xs uppercase tracking-[0.16em] text-[#F2F0EA] hover:border-[#C6A879] hover:text-[#C6A879] transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </button>

                  <a
                    href={video.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#C6A879] text-[#111210] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#F2F0EA] transition-colors"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
