import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRICING_PACKAGES } from '../data/portfolioData';
import { Reveal, HairlineRule } from './Reveal';

export default function Pricing({ selectedPackage, onSelectPackage }) {
  return (
    <section id="pricing" className="py-24 md:py-36 px-6 sm:px-10 lg:px-14">
      <div className="max-w-[1360px] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 md:pb-20">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A879]">
                05 / Pricing
              </p>
              <h2 className="mt-4 font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-[-0.025em] text-[#F2F0EA] leading-[1.08]">
                Introductory{' '}
                <span className="font-serif italic text-[#C6A879]">production rates.</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#A5A59D] font-light leading-relaxed max-w-md lg:ml-auto">
                Simple, transparent starting points designed for brands, creators, and independent
                projects.
              </p>
            </div>
          </div>
        </Reveal>

        <HairlineRule />

        {/* Editorial Rate Ledger (Not a SaaS Table) */}
        <div className="divide-y divide-[#F2F0EA]/10 border-b border-[#F2F0EA]/10">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const label = `${pkg.name} — ${pkg.price}`;
            const isSelected = selectedPackage === label;

            return (
              <Reveal key={pkg.id} delay={idx * 0.05} y={14}>
                <div
                  className={`py-8 md:py-11 px-2 sm:px-4 -mx-2 sm:-mx-4 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center transition-colors duration-300 ${
                    isSelected ? 'bg-[#191A17]' : 'hover:bg-[#191A17]/55'
                  }`}
                >
                  {/* Package Name */}
                  <div className="md:col-span-4 flex items-baseline gap-4">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#A5A59D]">
                      {pkg.index}
                    </span>
                    <h3 className="font-display text-lg sm:text-xl tracking-[0.12em] font-medium text-[#F2F0EA]">
                      {pkg.name}
                    </h3>
                  </div>

                  {/* Scope & Description */}
                  <div className="md:col-span-4 space-y-1">
                    <p className="text-sm sm:text-base text-[#F2F0EA] font-normal">
                      {pkg.duration}
                    </p>
                    <p className="text-xs sm:text-sm text-[#A5A59D] font-light leading-relaxed">
                      {pkg.note}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2 md:text-right">
                    <span className="font-display text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#C6A879]">
                      {pkg.price}
                    </span>
                  </div>

                  {/* Action */}
                  <div className="md:col-span-2 md:text-right">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(label)}
                      className={`inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] py-2 px-4 border transition-colors duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879] ${
                        isSelected
                          ? 'border-[#C6A879] bg-[#C6A879] text-[#111210]'
                          : 'border-[#F2F0EA]/20 text-[#F2F0EA] hover:border-[#C6A879] hover:text-[#C6A879]'
                      }`}
                    >
                      <span>{isSelected ? 'Selected' : 'Inquire'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Custom Projects Note */}
        <Reveal delay={0.15}>
          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-serif italic text-base sm:text-lg text-[#F2F0EA]/85">
              Custom projects and tailored packages are available upon request.
            </p>
            <button
              type="button"
              onClick={() => onSelectPackage('Custom Project / Tailored Package')}
              className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#C6A879] hover:text-[#F2F0EA] transition-colors"
            >
              <span>Request a custom quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
