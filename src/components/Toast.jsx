import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Toast({ message, onClose }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-4 bg-[#191A17] border border-[#C6A879]/40 px-5 py-3 text-xs tracking-[0.14em] uppercase text-[#F2F0EA]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A879]" />
          <span>{message}</span>
          <button
            type="button"
            onClick={onClose}
            className="text-[#A5A59D] hover:text-[#F2F0EA] ml-1"
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
