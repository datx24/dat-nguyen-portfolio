import React from 'react';
import { ArrowUp } from 'lucide-react';
import { CREATOR } from '../data/portfolioData';

export default function Footer({ onNavigate }) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#F2F0EA]/10 py-10 px-6 sm:px-10 lg:px-14">
      <div className="max-w-[1360px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display text-xs uppercase tracking-[0.22em] text-[#F2F0EA]">
            &copy; {year} {CREATOR.name} — {CREATOR.location}
          </p>
          <p className="font-serif italic text-xs text-[#A5A59D]">{CREATOR.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-[#A5A59D]">
          <a
            href={CREATOR.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C6A879] transition-colors"
          >
            WhatsApp
          </a>
          <a
            href={CREATOR.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#C6A879] transition-colors"
          >
            Facebook
          </a>
          <button
            type="button"
            onClick={() => onNavigate('hero')}
            className="inline-flex items-center gap-1.5 text-[#F2F0EA] hover:text-[#C6A879] transition-colors"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
