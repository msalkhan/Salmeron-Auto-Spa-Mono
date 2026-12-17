import { ArrowUpRight, Check } from 'lucide-react';
import {
  DETAIL_PACKAGES,
  STUDIO_IMAGES,
  type DetailPackage,
} from '../data/salmeronData';
import { ResilientImage } from './ResilientImage';

interface PackagesSectionProps {
  selectedPackageId: string | null;
  onSelectPackage: (pkg: DetailPackage) => void;
}

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="bg-[#0B0B0C] text-white border-b-2 border-[#27272A] scroll-mt-[68px]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-5 py-10 sm:px-8 lg:px-12 border-b-2 border-[#27272A]">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#EAB308] uppercase mb-3">
              FIXED DETAILING LEVELS · ZERO GUESSWORK
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.05] tracking-tight text-white uppercase">
              THREE PRECISION SERVICE TIERS
            </h2>
          </div>
          <p className="font-mono text-xs text-zinc-400 max-w-md">
            SEDANS · COUPES · DAILY SUVS · LIFTED TEXAS TRUCKS. SELECT A LEVEL TO JUMP STRAIGHT TO
            DIRECT DISPATCH.
          </p>
        </div>

        {/* 3-Tier Sharply Bordered Columns (No Gaps, Shared 2px Dividers) */}
        <div className="grid grid-cols-1 lg:grid-cols-3">
          {DETAIL_PACKAGES.map((pkg, idx) => {
            const isActive = selectedPackageId === pkg.id;
            const dividerClass =
              idx < DETAIL_PACKAGES.length - 1
                ? 'border-b-2 lg:border-b-0 lg:border-r-2 border-[#27272A]'
                : '';

            return (
              <article
                key={pkg.id}
                className={`relative flex flex-col justify-between bg-[#0B0B0C] ${dividerClass} ${
                  pkg.featured ? 'bg-[#101013]' : ''
                }`}
              >
                {/* Signal Yellow Top Accent Bar for Featured Level 02 */}
                {pkg.featured ? (
                  <div className="h-2 w-full bg-[#EAB308]" aria-hidden="true" />
                ) : (
                  <div className="h-2 w-full bg-transparent border-b-0" aria-hidden="true" />
                )}

                <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-between flex-1 gap-8">
                  <div>
                    {/* Level Kicker & Featured Label (Unboxed Typographic Contrast) */}
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`font-mono text-xs font-bold tracking-wider uppercase ${
                          pkg.featured ? 'text-[#EAB308]' : 'text-zinc-400'
                        }`}
                      >
                        {pkg.headerLabel}
                      </span>
                      {pkg.featured && (
                        <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#0B0B0C] bg-[#EAB308] px-2 py-0.5 rounded-[2px]">
                          MOST REQUESTED
                        </span>
                      )}
                    </div>

                    {/* Package Title */}
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-white">
                      {pkg.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                      {pkg.tagline}
                    </p>

                    {/* Ideal For Spec Line */}
                    <div className="mt-5 py-3 border-y-2 border-[#27272A]">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                        BUILT FOR
                      </p>
                      <p className="mt-1 text-xs sm:text-sm font-medium text-zinc-200">
                        {pkg.bestFor}
                      </p>
                    </div>

                    {/* Checklist */}
                    <ul className="mt-6 space-y-3">
                      {pkg.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-snug text-zinc-200"
                        >
                          <Check
                            className={`h-4 w-4 mt-0.5 shrink-0 ${
                              pkg.featured ? 'text-[#EAB308]' : 'text-zinc-400'
                            }`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Direct "Book This Level" Button */}
                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-[4px] border-2 px-5 py-4 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors duration-150 min-h-[52px] whitespace-nowrap ${
                      pkg.featured || isActive
                        ? 'border-[#EAB308] bg-[#EAB308] text-[#0B0B0C] hover:bg-[#FACC15] hover:border-[#FACC15]'
                        : 'border-white bg-transparent text-white hover:bg-white hover:text-[#0B0B0C]'
                    }`}
                  >
                    <span>{isActive ? 'Selected: Go to Booking' : 'Book This Level'}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Texas Studio Detailing Proof Strip (Asymmetric 2px Bordered Photo Grid) */}
        <div className="border-t-2 border-[#27272A]">
          <div className="px-5 py-4 sm:px-8 lg:px-12 border-b-2 border-[#27272A] bg-[#0F0F12] flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold tracking-wider uppercase text-white">
              TEXAS FLEET STUDIO FINISH · FOAM · ALLOY DECON · MIRROR PAINT · CABIN STEAM
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-zinc-400">
              TRUCKS · SUVS · MUSCLE CARS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12">
            {/* Wide Feature Shot: Tahoe RST Foam Cannon */}
            <figure className="md:col-span-6 relative aspect-[16/10] border-b-2 md:border-b-0 md:border-r-2 border-[#27272A] bg-[#141417] overflow-hidden">
              <ResilientImage
                src={STUDIO_IMAGES.foamCannon.src}
                alt={STUDIO_IMAGES.foamCannon.alt}
                fallbackTitle={STUDIO_IMAGES.foamCannon.caption}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 to-transparent"
              />
              <figcaption className="absolute bottom-3 left-4 right-4 font-mono text-[11px] font-bold tracking-wider uppercase text-white">
                {STUDIO_IMAGES.foamCannon.caption}
              </figcaption>
            </figure>

            {/* Right 6 Columns: 3 Macro Craft Panels */}
            <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-3 h-full">
              {[
                STUDIO_IMAGES.alloyWheel,
                STUDIO_IMAGES.mirrorPaint,
                STUDIO_IMAGES.cleanInterior,
              ].map((img, i) => (
                <figure
                  key={img.src}
                  className={`relative aspect-[4/3] sm:aspect-auto sm:min-h-[220px] h-full bg-[#141417] overflow-hidden ${
                    i < 2
                      ? 'border-b-2 sm:border-b-0 sm:border-r-2 border-[#27272A]'
                      : ''
                  }`}
                >
                  <ResilientImage
                    src={img.src}
                    alt={img.alt}
                    fallbackTitle={img.caption}
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                  />
                  <figcaption className="absolute bottom-3 left-3 right-3 font-mono text-[10px] font-bold tracking-wider uppercase text-zinc-100 leading-snug">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
