import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { CREATOR, PORTFOLIO_CATEGORIES, PRICING_PACKAGES } from '../data/portfolioData';
import { WhatsAppIcon, FacebookIcon } from './BrandIcons';
import { Reveal, HairlineRule } from './Reveal';

const PACKAGE_OPTIONS = [
  ...PRICING_PACKAGES.map((pkg) => `${pkg.name} — ${pkg.price}`),
  'Custom Project / Tailored Package',
];

const CATEGORY_OPTIONS = PORTFOLIO_CATEGORIES.filter((cat) => cat !== 'All');

export default function Contact({
  selectedCategory,
  selectedPackage,
  onCategoryChange,
  onPackageChange,
  onCopyText,
}) {
  const [ideaNote, setIdeaNote] = useState('');
  const [copiedPhone, setCopiedPhone] = useState(false);

  const buildWhatsAppHref = () => {
    const lines = [
      'Hi Dat Nguyen,',
      `I would like to discuss a video project.`,
      selectedCategory ? `Category: ${selectedCategory}` : null,
      selectedPackage ? `Package: ${selectedPackage}` : null,
      ideaNote.trim() ? `Project note: ${ideaNote.trim()}` : null,
    ].filter(Boolean);

    return `${CREATOR.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleCopyPhone = () => {
    onCopyText(CREATOR.whatsappDisplay, 'WhatsApp number copied');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2200);
  };

  return (
    <section
      id="contact"
      className="py-28 md:py-40 px-6 sm:px-10 lg:px-14 border-t border-[#F2F0EA]/10"
    >
      <div className="max-w-[1360px] mx-auto">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A879]">07 / Contact</p>

          <h2 className="mt-6 font-display font-light text-4xl sm:text-6xl md:text-7xl tracking-[-0.03em] leading-[1.02] text-[#F2F0EA] max-w-5xl">
            HAVE AN IDEA?{' '}
            <span className="font-serif italic text-[#C6A879] block sm:inline">
              LET&apos;S MAKE IT VISUAL.
            </span>
          </h2>
        </Reveal>

        <HairlineRule className="my-12 md:my-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left: Direct Contact Details & Prominent WhatsApp CTA */}
          <Reveal className="lg:col-span-6 space-y-10">
            <p className="text-base text-[#A5A59D] font-light leading-relaxed max-w-lg">
              Share your concept, reference mood, or timeline directly. Fast, personal
              communication from initial idea through final delivery.
            </p>

            {/* Prominent WhatsApp Button */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C6A879] text-[#111210] text-xs sm:text-[13px] uppercase tracking-[0.2em] font-medium hover:bg-[#F2F0EA] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#F2F0EA]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.8} />
              </a>

              <a
                href={CREATOR.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#F2F0EA]/20 text-[#F2F0EA] text-xs sm:text-[13px] uppercase tracking-[0.18em] hover:border-[#C6A879] hover:text-[#C6A879] transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
              >
                <FacebookIcon className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>

            {/* Clean Contact Directory */}
            <dl className="pt-4 space-y-6 border-t border-[#F2F0EA]/10">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A5A59D]">Creator</dt>
                <dd className="text-base text-[#F2F0EA] font-light">{CREATOR.displayName}</dd>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A5A59D]">WhatsApp</dt>
                <dd className="flex items-center gap-3">
                  <a
                    href={CREATOR.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base text-[#F2F0EA] hover:text-[#C6A879] transition-colors font-light"
                  >
                    {CREATOR.whatsappDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    aria-label="Copy WhatsApp number"
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#A5A59D] hover:text-[#C6A879] transition-colors"
                  >
                    {copiedPhone ? (
                      <Check className="w-3.5 h-3.5 text-[#C6A879]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                  </button>
                </dd>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <dt className="text-[11px] uppercase tracking-[0.22em] text-[#A5A59D]">Facebook</dt>
                <dd>
                  <a
                    href={CREATOR.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-base text-[#F2F0EA] hover:text-[#C6A879] transition-colors font-light break-all"
                  >
                    <span>{CREATOR.facebookDisplay}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Right: Quiet Editorial Project Brief Composer */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="bg-[#191A17] border border-[#F2F0EA]/10 p-7 sm:p-10 space-y-7">
              <div className="space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A879]">
                  Quick Project Brief
                </p>
                <p className="text-sm text-[#A5A59D] font-light">
                  Optional—prepare your message below and open it directly in WhatsApp.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="brief-category"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#A5A59D] mb-2.5"
                  >
                    Category
                  </label>
                  <select
                    id="brief-category"
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="w-full bg-[#111210] border border-[#F2F0EA]/15 px-4 py-3 text-sm text-[#F2F0EA] focus:border-[#C6A879] focus:outline-none transition-colors"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#111210] text-[#F2F0EA]">
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-package"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#A5A59D] mb-2.5"
                  >
                    Package
                  </label>
                  <select
                    id="brief-package"
                    value={selectedPackage}
                    onChange={(e) => onPackageChange(e.target.value)}
                    className="w-full bg-[#111210] border border-[#F2F0EA]/15 px-4 py-3 text-sm text-[#F2F0EA] focus:border-[#C6A879] focus:outline-none transition-colors"
                  >
                    {PACKAGE_OPTIONS.map((pkg) => (
                      <option key={pkg} value={pkg} className="bg-[#111210] text-[#F2F0EA]">
                        {pkg}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-note"
                    className="block text-[11px] uppercase tracking-[0.2em] text-[#A5A59D] mb-2.5"
                  >
                    Your Idea (Optional)
                  </label>
                  <textarea
                    id="brief-note"
                    rows={3}
                    value={ideaNote}
                    onChange={(e) => setIdeaNote(e.target.value)}
                    placeholder="Briefly describe the visual style, duration, or goal..."
                    className="w-full bg-[#111210] border border-[#F2F0EA]/15 px-4 py-3 text-sm text-[#F2F0EA] placeholder:text-[#A5A59D]/50 focus:border-[#C6A879] focus:outline-none transition-colors resize-none"
                  />
                </div>

                <a
                  href={buildWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#F2F0EA] text-[#111210] text-xs uppercase tracking-[0.2em] font-medium hover:bg-[#C6A879] transition-colors duration-300"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Send Brief via WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
