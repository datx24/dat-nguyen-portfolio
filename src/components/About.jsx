import React from 'react';
import { ABOUT_FACTS, ASSETS, CREATOR } from '../data/portfolioData';
import { Reveal, HairlineRule } from './Reveal';

export default function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-36 px-6 sm:px-10 lg:px-14 bg-[#191A17]/65 border-t border-[#F2F0EA]/10"
    >
      <div className="max-w-[1360px] mx-auto">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A879]">06 / About</p>
        </Reveal>

        <div className="mt-10 md:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Studio Photograph */}
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#111210] border border-[#F2F0EA]/10">
                <img
                  src={ASSETS.aboutStudioStill}
                  alt="Minimalist creative workspace in Vietnam with soft natural afternoon light"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#A5A59D]">
                <span>{CREATOR.displayName} · Studio</span>
                <span>{CREATOR.location}</span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Editorial Bio */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <Reveal delay={0.1}>
              <h2 className="font-display font-light text-3xl sm:text-4xl md:text-[44px] tracking-[-0.025em] text-[#F2F0EA] leading-[1.12]">
                An independent visual creator working across{' '}
                <span className="font-serif italic text-[#C6A879]">
                  borders, industries, and formats.
                </span>
              </h2>

              <div className="mt-8 space-y-5 text-sm sm:text-base text-[#A5A59D] font-light leading-relaxed max-w-2xl">
                <p>
                  I&apos;m Dat Nguyen, an independent AI video creator based in Vietnam. My work
                  sits at the intersection of creative direction, visual storytelling, and modern
                  generative video workflows—producing pieces that feel deliberate, cinematic, and
                  aligned with each project&apos;s identity.
                </p>
                <p>
                  Rather than limiting myself to a single niche, I enjoy adapting across
                  commercials, brand showcases, travel visuals, narrative concepts, gaming teasers,
                  and short-form social reels. That versatility keeps the creative perspective
                  sharp and brings fresh visual solutions to every brief.
                </p>
                <p>
                  I collaborate directly with brands, founders, agencies, and international clients
                  worldwide—from early visual concepting through pacing, refinement, and final
                  delivery.
                </p>
              </div>
            </Reveal>

            <HairlineRule className="my-10 md:my-12" />

            <Reveal delay={0.18}>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="space-y-1">
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A879]">
                      {fact.label}
                    </dt>
                    <dd className="text-sm sm:text-[15px] text-[#F2F0EA] font-light">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
