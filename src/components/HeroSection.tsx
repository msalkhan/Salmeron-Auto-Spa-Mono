import { ArrowDown, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, STUDIO_IMAGES, buildSmsHref } from '../data/salmeronData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const heroSmsHref = buildSmsHref(
    'Hi Salmeron Auto Spa! I want to book a hand wash / detailing appointment in Porter, TX.'
  );

  return (
    <section
      id="top"
      className="pt-[68px] bg-[#0B0B0C] text-white border-b-2 border-[#27272A]"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Cell: Jet Black Command Typography & Dual CTAs */}
        <div className="lg:col-span-6 flex flex-col justify-between bg-[#0B0B0C] lg:border-r-2 border-[#27272A]">
          <div className="px-5 py-12 sm:px-8 sm:py-16 lg:pl-12 lg:pr-16 lg:py-20 flex flex-col justify-center flex-1">
            {/* Yellow Monospace Tag (clean unboxed metadata) */}
            <p className="font-mono text-xs sm:text-[13px] font-bold tracking-[0.14em] text-[#EAB308] uppercase mb-5">
              PORTER, TX 77365 · HAND WASH &amp; DETAILING
            </p>

            {/* Strong SEO H1 */}
            <h1 className="font-display text-[2.1rem] sm:text-[2.85rem] lg:text-[2.9rem] xl:text-[3.35rem] font-extrabold leading-[0.98] tracking-tight text-white uppercase max-w-xl">
              PRECISION DETAILING.
              <span className="block text-[#EAB308] mt-1">ZERO SHORTCUTS.</span>
            </h1>

            {/* Concrete Subheadline */}
            <p className="mt-6 text-base sm:text-lg leading-relaxed text-zinc-300 max-w-xl">
              Scratch-free hand washes, deep interior resets, and heavy-duty truck &amp; SUV
              detailing in Porter, built for drivers who care about their paint.
            </p>

            {/* Dual High-Contrast CTAs */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href="#builder"
                className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#EAB308] px-6 py-4 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0B0B0C] hover:bg-[#FACC15] transition-colors duration-150 min-h-[52px] whitespace-nowrap"
              >
                <span>Build Your Wash Below</span>
                <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href={heroSmsHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-[4px] border-2 border-white bg-transparent px-6 py-4 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-white hover:bg-white hover:text-[#0B0B0C] transition-colors duration-150 min-h-[52px] whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Text {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Grounded Studio Spec Bar */}
          <div className="grid grid-cols-2 border-t-2 border-[#27272A] bg-[#0F0F12]">
            <div className="px-5 py-4 sm:px-8 lg:px-12 border-r-2 border-[#27272A]">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                SERVICE CORRIDOR
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-white">
                PORTER · KINGWOOD · NEW CANEY · HUMBLE
              </p>
            </div>
            <div className="px-5 py-4 sm:px-8 lg:px-10">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-zinc-400 uppercase">
                STUDIO METHOD
              </p>
              <p className="mt-1 font-mono text-xs font-bold text-white">
                100% HAND WASH · NO TUNNEL BRUSHES
              </p>
            </div>
          </div>
        </div>

        {/* Right Cell: Dramatic Black Texas Truck Studio Shot + Bottom-Left Signal Yellow Status Tag */}
        <div className="lg:col-span-6 relative min-h-[340px] sm:min-h-[440px] lg:min-h-[620px] bg-[#111111] border-t-2 lg:border-t-0 border-[#27272A] overflow-hidden">
          <ResilientImage
            src={STUDIO_IMAGES.heroTruck.src}
            alt={STUDIO_IMAGES.heroTruck.alt}
            fallbackTitle={STUDIO_IMAGES.heroTruck.caption}
            loading="eager"
            className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
          />

          {/* Measured Dark Contrast Scrim at Bottom Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/90 via-black/45 to-transparent"
          />

          {/* Crisp Bottom-Left Signal Yellow Status Tag */}
          <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
            <div className="inline-flex items-center rounded-[2px] border-2 border-[#0B0B0C] bg-[#EAB308] px-3.5 py-2.5 font-mono text-xs font-bold tracking-wider uppercase text-[#0B0B0C]">
              {BUSINESS_INFO.hoursShort}
            </div>
            <span className="font-mono text-[11px] font-semibold tracking-wider text-zinc-200 uppercase">
              FORD F-150 · STUDIO HAND DETAIL
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
