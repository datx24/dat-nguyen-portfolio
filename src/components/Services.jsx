import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';
import { Reveal, HairlineRule } from './Reveal';

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="py-24 md:py-36 px-6 sm:px-10 lg:px-14 border-t border-[#F2F0EA]/10">
      <div className="max-w-[1360px] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-14 md:pb-20">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A879]">
                03 / What I Create
              </p>
              <h2 className="mt-4 font-display font-light text-3xl sm:text-4xl md:text-5xl tracking-[-0.025em] text-[#F2F0EA] leading-[1.08]">
                Versatile production across{' '}
                <span className="font-serif italic text-[#C6A879]">commercial &amp; narrative</span>{' '}
                work.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-sm text-[#A5A59D] font-light leading-relaxed max-w-md lg:ml-auto">
                Each commission is tailored to its channel, tone, and audience—whether a focused
                fifteen-second spot or an atmospheric visual story.
              </p>
            </div>
          </div>
        </Reveal>

        <HairlineRule />

        {/* Clean Editorial Index List */}
        <div className="divide-y divide-[#F2F0EA]/10 border-b border-[#F2F0EA]/10">
          {SERVICES.map((service, idx) => (
            <Reveal key={service.number} delay={idx * 0.04} y={14}>
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="w-full text-left group py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline transition-colors duration-300 hover:bg-[#191A17]/60 px-2 sm:px-4 -mx-2 sm:-mx-4 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C6A879]"
              >
                {/* Index + Title */}
                <div className="md:col-span-5 flex items-baseline gap-4 sm:gap-6">
                  <span className="font-display text-xs sm:text-sm tracking-[0.2em] text-[#C6A879] shrink-0">
                    {service.number} /
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl md:text-[26px] font-light tracking-[-0.02em] text-[#F2F0EA] group-hover:text-[#C6A879] transition-colors duration-300">
                    {service.title}
                  </h3>
                </div>

                {/* Concise Description */}
                <div className="md:col-span-5 pl-9 sm:pl-12 md:pl-0">
                  <p className="text-sm text-[#A5A59D] font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Format + Subtle Arrow */}
                <div className="md:col-span-2 pl-9 sm:pl-12 md:pl-0 flex items-center md:justify-end gap-3">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#A5A59D] md:hidden lg:inline group-hover:text-[#F2F0EA] transition-colors">
                    Inquire
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#A5A59D] group-hover:text-[#C6A879] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                    strokeWidth={1.5}
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
