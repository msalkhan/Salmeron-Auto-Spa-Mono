import { MessageSquare, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildSmsHref } from '../data/salmeronData';

export function FooterAndMobileBar() {
  const mobileSmsHref = buildSmsHref(
    'Hi Salmeron Auto Spa! I want to schedule a hand wash or detail in Porter, TX.'
  );

  return (
    <>
      {/* Minimal Stark Monochrome Footer */}
      <footer className="bg-[#0B0B0C] text-zinc-400 pb-20 md:pb-0">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b-2 border-[#27272A]">
            <div className="md:col-span-6 space-y-3">
              <p className="font-display text-lg font-extrabold tracking-tight uppercase text-white">
                SALMERON AUTO SPA
              </p>
              <p className="text-sm leading-relaxed text-zinc-400 max-w-xl">
                Scratch-free hand car wash, full interior steam detailing, wheel decontamination,
                and heavy-duty truck &amp; SUV resets in Porter, TX 77365. Serving Porter,
                Kingwood, New Caney, Humble, Valley Ranch, Spring, and North Houston.
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 font-mono text-xs">
              <p className="font-bold uppercase tracking-wider text-white">DIRECT CONTACT</p>
              <p>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-[#EAB308] hover:underline font-bold"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-zinc-400">{BUSINESS_INFO.location}</p>
            </div>

            <div className="md:col-span-3 space-y-2 font-mono text-xs">
              <p className="font-bold uppercase tracking-wider text-white">SHOP HOURS</p>
              <p className="text-zinc-300">Mon – Sat: 9:00 AM – 5:00 PM</p>
              <p className="text-zinc-500">Sunday: Closed</p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] text-zinc-500">
            <p>© {new Date().getFullYear()} Salmeron Auto Spa. All rights reserved.</p>
            <p className="uppercase tracking-wider">
              AUTO DETAILING &amp; HAND CAR WASH · PORTER, TX 77365
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile-Only Fixed Bottom Action Bar (Compact 54px Height) */}
      <div
        role="region"
        aria-label="Quick call and text actions"
        className="fixed bottom-0 left-0 right-0 z-50 md:hidden grid grid-cols-2 border-t-2 border-[#0B0B0C] bg-[#0B0B0C]"
      >
        <a
          href={mobileSmsHref}
          className="inline-flex items-center justify-center gap-2 bg-[#EAB308] px-4 py-3.5 font-mono text-xs font-bold tracking-wider uppercase text-[#0B0B0C] border-r-2 border-[#0B0B0C] active:bg-[#FACC15] min-h-[54px] whitespace-nowrap"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>TEXT NOW</span>
        </a>
        <a
          href={BUSINESS_INFO.phoneHref}
          className="inline-flex items-center justify-center gap-2 bg-white px-4 py-3.5 font-mono text-xs font-bold tracking-wider uppercase text-[#0B0B0C] active:bg-zinc-200 min-h-[54px] whitespace-nowrap"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>CALL NOW</span>
        </a>
      </div>
    </>
  );
}
