import React from 'react';
import { APPROACH_PILLARS } from '../data/portfolioData';
import { Reveal, HairlineRule } from './Reveal';

export default function Approach() {
  return (
    <section
      id="approach"
      className="py-28 md:py-40 px-6 sm:px-10 lg:px-14 bg-[#191A17] border-y border-[#F2F0EA]/10"
    >
      <div className="max-w-[1360px] mx-auto">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A879]">
            04 / Creative Approach
          </p>

          <blockquote className="mt-8 md:mt-10 max-w-4xl">
            <h2 className="font-display font-light text-3xl sm:text-5xl md:text-[56px] tracking-[-0.03em] leading-[1.08] text-[#F2F0EA]">
              Technology is the tool.{' '}
              <span className="font-serif italic text-[#C6A879]">
                Creativity is the direction.
              </span>
            </h2>
          </blockquote>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 lg:col-start-7">
              <p className="text-base sm:text-lg text-[#F2F0EA]/85 font-light leading-relaxed">
                Every video begins long before generation—with a clear idea, a considered visual
                direction, and a story worth holding onto. AI expands the visual vocabulary and
                speeds up exploration, but taste, framing, rhythm, and restraint decide whether a
                piece actually resonates.
              </p>
            </div>
          </div>
        </Reveal>

        <HairlineRule className="mt-16 md:mt-24 mb-12 md:mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {APPROACH_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.number} delay={0.08 * idx} y={16}>
              <div className="space-y-4">
                <span className="block text-[11px] uppercase tracking-[0.22em] text-[#C6A879]">
                  {pillar.number}
                </span>
                <h3 className="font-display text-xl font-normal tracking-[-0.015em] text-[#F2F0EA]">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#A5A59D] font-light leading-relaxed">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
