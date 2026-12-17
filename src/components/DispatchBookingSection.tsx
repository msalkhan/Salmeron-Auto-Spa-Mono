import { MapPin, MessageSquare, Phone, Clock } from 'lucide-react';
import {
  BUSINESS_INFO,
  DETAIL_PACKAGES,
  WEEKLY_SCHEDULE,
  buildSmsHref,
  type DetailPackage,
} from '../data/salmeronData';

interface DispatchBookingSectionProps {
  selectedPackage: DetailPackage | null;
  onClearPackage: () => void;
  onPickPackage: (pkg: DetailPackage) => void;
}

export function DispatchBookingSection({
  selectedPackage,
  onClearPackage,
  onPickPackage,
}: DispatchBookingSectionProps) {
  const directTextMessage = selectedPackage
    ? `Hi Salmeron Auto Spa! I'd like to book ${selectedPackage.headerLabel} in Porter, TX. What openings do you have Monday to Saturday, 9 AM to 5 PM?`
    : `Hi Salmeron Auto Spa! I'd like to schedule a hand wash or detailing service in Porter, TX.`;

  const directSmsHref = buildSmsHref(directTextMessage);

  return (
    <section
      id="booking"
      className="bg-[#0B0B0C] text-white border-b-2 border-[#27272A] scroll-mt-[68px]"
    >
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left Column: Direct Dispatch, Hours & Service Area */}
        <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 lg:border-r-2 border-[#27272A] flex flex-col justify-between gap-8">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#EAB308] uppercase mb-3">
              DIRECT DISPATCH · CALL OR TEXT STRAIGHT TO THE BAY
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.05] tracking-tight text-white uppercase">
              BOOK YOUR SPOT IN PORTER, TX
            </h2>
            <p className="mt-4 text-sm sm:text-base text-zinc-300 max-w-2xl leading-relaxed">
              Skip online booking portals and call centers. Call or text us directly with your
              vehicle and preferred day, and we will confirm your drop-off time right away.
            </p>

            {/* Quick Tier Selector Synced with Packages Section */}
            <div className="mt-6">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                  SELECT SERVICE LEVEL FOR DIRECT TEXT (OPTIONAL)
                </span>
                {selectedPackage && (
                  <button
                    type="button"
                    onClick={onClearPackage}
                    className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#EAB308] hover:underline"
                  >
                    CLEAR
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {DETAIL_PACKAGES.map((pkg) => {
                  const isPicked = selectedPackage?.id === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => onPickPackage(pkg)}
                      aria-pressed={isPicked}
                      className={`rounded-[4px] border-2 px-3 py-2.5 text-left font-mono text-xs font-bold uppercase tracking-wider transition-colors min-h-[44px] ${
                        isPicked
                          ? 'border-[#EAB308] bg-[#EAB308] text-[#0B0B0C]'
                          : 'border-[#27272A] bg-[#141417] text-zinc-200 hover:border-white'
                      }`}
                    >
                      <span className="block text-[10px] opacity-80">{pkg.level}</span>
                      <span className="block truncate">{pkg.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Direct Call & Direct Text Buttons */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-[4px] bg-[#EAB308] px-6 py-4 font-mono text-sm font-bold tracking-wider uppercase text-[#0B0B0C] hover:bg-[#FACC15] transition-colors min-h-[54px] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>CALL {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <a
                href={directSmsHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-[4px] border-2 border-white bg-transparent px-6 py-4 font-mono text-sm font-bold tracking-wider uppercase text-white hover:bg-white hover:text-[#0B0B0C] transition-colors min-h-[54px] whitespace-nowrap"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>TEXT {BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Schedule & Service Area Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-2 border-[#27272A] bg-[#101013]">
            {/* Weekly Schedule */}
            <div className="p-5 border-b-2 sm:border-b-0 sm:border-r-2 border-[#27272A]">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-[#EAB308] shrink-0" aria-hidden="true" />
                <h3 className="font-mono text-xs font-bold tracking-wider uppercase text-white">
                  OPERATING HOURS
                </h3>
              </div>

              <dl className="space-y-1.5 font-mono text-xs tabular-nums">
                {WEEKLY_SCHEDULE.map((row) => (
                  <div
                    key={row.day}
                    className="flex items-center justify-between gap-2 py-0.5"
                  >
                    <dt className={row.open ? 'text-zinc-300' : 'text-zinc-500'}>
                      {row.day}
                    </dt>
                    <dd
                      className={
                        row.open
                          ? 'font-semibold text-white'
                          : 'font-bold uppercase text-[#EAB308]'
                      }
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Porter & North Houston Coverage */}
            <div className="p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MapPin className="h-4 w-4 text-[#EAB308] shrink-0" aria-hidden="true" />
                  <h3 className="font-mono text-xs font-bold tracking-wider uppercase text-white">
                    PORTER &amp; NORTH HOUSTON
                  </h3>
                </div>
                <p className="font-mono text-xs font-bold text-[#EAB308] uppercase">
                  {BUSINESS_INFO.location}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  Proudly detailing daily drivers, lifted pickups, and family SUVs across{' '}
                  <strong className="text-white font-semibold">
                    Porter, Kingwood, New Caney, Humble, Valley Ranch, Spring
                  </strong>{' '}
                  and the Highway 59 / I-69 North Houston corridor.
                </p>
              </div>

              <p className="font-mono text-[11px] font-semibold text-zinc-400 border-t border-[#27272A] pt-3">
                PORTER · KINGWOOD · NEW CANEY · HUMBLE · VALLEY RANCH · SPRING
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Honest Founding Client Note (Zero Fabricated Reviews) */}
        <div className="lg:col-span-5 bg-[#121215] p-6 sm:p-10 lg:p-12 border-t-2 lg:border-t-0 border-[#27272A] flex flex-col justify-between gap-8">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#EAB308] uppercase mb-3">
              HONEST FOUNDING CLIENT NOTE
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase leading-tight text-white">
              EARNED ONE VEHICLE AT A TIME.
            </h3>

            <div className="mt-6 border-2 border-[#EAB308] bg-[#0B0B0C] p-6">
              <p className="text-base sm:text-lg leading-relaxed text-white font-medium">
                &ldquo;New on Yelp in Porter, TX 77365. Stop by, see our work firsthand, and leave
                us your honest review.&rdquo;
              </p>
              <p className="mt-4 font-mono text-xs font-semibold tracking-wider uppercase text-zinc-400">
                SALMERON AUTO SPA · PORTER, TX 77365
              </p>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-zinc-300">
              We do not buy fake star ratings or recycle stock testimonials. Every truck, SUV, and
              car that leaves our bay is inspected panel by panel under bright LED lighting before
              we hand back the keys.
            </p>
          </div>

          {/* 3-Step Drop-Off Inspection Protocol */}
          <div className="border-t-2 border-[#27272A] pt-6 space-y-4">
            <p className="font-mono text-xs font-bold tracking-wider uppercase text-zinc-400">
              WHAT HAPPENS WHEN YOU ARRIVE
            </p>
            <ol className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#EAB308] pt-0.5 tabular-nums">
                  01.
                </span>
                <span className="text-zinc-200">
                  <strong className="text-white">Paint &amp; Cabin Walkaround:</strong> We point out
                  bug buildup, stains, or trouble spots and lock in your exact service plan.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#EAB308] pt-0.5 tabular-nums">
                  02.
                </span>
                <span className="text-zinc-200">
                  <strong className="text-white">Zero-Shortcut Hand Execution:</strong> Fresh
                  microfiber mitts, pH-neutral foam, iron decon, and thorough interior extraction.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="font-mono text-xs font-bold text-[#EAB308] pt-0.5 tabular-nums">
                  03.
                </span>
                <span className="text-zinc-200">
                  <strong className="text-white">Final Reflection Check:</strong> Walk the vehicle
                  with us before you drive off and judge our craft with your own eyes.
                </span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
