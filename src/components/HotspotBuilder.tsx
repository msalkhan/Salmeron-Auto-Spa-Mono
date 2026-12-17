import { useState } from 'react';
import { Check, Copy, MessageSquare, RotateCcw, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  PREFERRED_DAYS,
  TARGET_ZONES,
  buildSmsHref,
  type PreferredDay,
  type ZoneId,
} from '../data/salmeronData';

const QUICK_VEHICLES = [
  '2024 Ford F-150',
  'Chevy Tahoe RST',
  'Ram 1500 Crew Cab',
  'Dodge Challenger',
] as const;

export function HotspotBuilder() {
  const [selectedZones, setSelectedZones] = useState<ZoneId[]>([
    'exterior',
    'wheels',
  ]);
  const [vehicleModel, setVehicleModel] = useState<string>('');
  const [preferredDay, setPreferredDay] = useState<PreferredDay>('Sat');
  const [copied, setCopied] = useState<boolean>(false);

  const toggleZone = (id: ZoneId) => {
    setSelectedZones((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectAllZones = () => {
    setSelectedZones(TARGET_ZONES.map((z) => z.id));
  };

  const clearZones = () => {
    setSelectedZones([]);
  };

  const activeZoneObjects = TARGET_ZONES.filter((z) =>
    selectedZones.includes(z.id)
  );

  const trimmedVehicle = vehicleModel.trim() || 'My Vehicle (TBD)';
  const zoneSummaryForSms =
    activeZoneObjects.length > 0
      ? activeZoneObjects.map((z) => `${z.code} ${z.shortTitle}`).join(', ')
      : 'Full Wash Quote (Need Recommendation)';

  const smsBody = [
    'Hi Salmeron Auto Spa! Custom Wash Build from your website:',
    `Vehicle: ${trimmedVehicle}`,
    `Preferred Day: ${preferredDay} (9 AM to 5 PM)`,
    `Target Zones (${activeZoneObjects.length}): ${zoneSummaryForSms}`,
    'Please let me know availability & quote in Porter, TX!',
  ].join('\n');

  const smsHref = buildSmsHref(smsBody);

  const handleCopySpec = async () => {
    try {
      await navigator.clipboard.writeText(smsBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const isExterior = selectedZones.includes('exterior');
  const isInterior = selectedZones.includes('interior');
  const isWheels = selectedZones.includes('wheels');
  const isHeadlights = selectedZones.includes('headlights');

  return (
    <section
      id="builder"
      className="bg-white text-[#0B0B0C] border-b-2 border-[#111111] scroll-mt-[68px]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Header Strip */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 px-5 py-10 sm:px-8 lg:px-12 border-b-2 border-[#111111]">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#52525B] uppercase mb-3">
              INTERACTIVE TARGET ZONE BUILDER · PORTER, TX 77365
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0B0B0C] uppercase">
              TAP YOUR TARGET ZONES TO BUILD A CUSTOM WASH
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={selectAllZones}
              className="rounded-[4px] border-2 border-[#111111] bg-[#0B0B0C] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white hover:bg-[#EAB308] hover:text-[#0B0B0C] transition-colors duration-150 min-h-[42px] whitespace-nowrap"
            >
              Select All 4
            </button>
            <button
              type="button"
              onClick={clearZones}
              className="inline-flex items-center gap-1.5 rounded-[4px] border-2 border-[#111111] bg-white px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#0B0B0C] hover:bg-zinc-100 transition-colors duration-150 min-h-[42px] whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Builder Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 7 Columns: Vehicle Schematic + 4-Zone Selector Grid */}
          <div className="lg:col-span-7 flex flex-col lg:border-r-2 border-[#111111]">
            {/* Interactive Technical Vehicle Schematic */}
            <div className="relative bg-[#FAFAFA] border-b-2 border-[#111111] p-5 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#52525B]">
                  CREW-CAB TRUCK &amp; SUV SCHEMATIC · CLICK PINS TO TOGGLE
                </span>
                <span className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#0B0B0C] tabular-nums">
                  {selectedZones.length}/4 ZONES ARMED
                </span>
              </div>

              <div className="relative mx-auto w-full max-w-[700px] aspect-[16/8.2] select-none border-2 border-[#111111] bg-white overflow-hidden">
                {/* Crisp Drafting Grid Background */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-35"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #E4E4E7 1px, transparent 1px), linear-gradient(to bottom, #E4E4E7 1px, transparent 1px)',
                    backgroundSize: '24px 24px',
                  }}
                />

                {/* Texas Crew-Cab Truck Engineering SVG */}
                <svg
                  viewBox="0 0 800 410"
                  className="relative z-10 h-full w-full"
                  role="img"
                  aria-label="Interactive Texas crew-cab pickup truck schematic showing exterior paint, interior cabin, wheels and tires, and headlights and trim zones"
                >
                  {/* Ground Reference Line */}
                  <line
                    x1="36"
                    y1="342"
                    x2="764"
                    y2="342"
                    stroke="#111111"
                    strokeWidth="2.5"
                    strokeDasharray="8 6"
                  />

                  {/* Main Body Shell — Zone 01: Exterior Paint */}
                  <g
                    onClick={() => toggleZone('exterior')}
                    className="cursor-pointer transition-colors duration-150"
                  >
                    <path
                      d="M 88 265 L 88 186 Q 92 172 115 168 L 265 156 L 348 88 L 538 88 L 548 164 L 716 164 L 724 256 L 712 276 L 668 276 A 64 64 0 0 0 540 276 L 284 276 A 64 64 0 0 0 156 276 L 98 276 Z"
                      fill={isExterior ? '#FEF08A' : '#F4F4F5'}
                      stroke="#111111"
                      strokeWidth="3.5"
                      strokeLinejoin="miter"
                    />
                    {/* Hood & Belt Body Crease Line */}
                    <path
                      d="M 102 204 L 266 196 L 546 192 L 716 192"
                      fill="none"
                      stroke={isExterior ? '#0B0B0C' : '#52525B'}
                      strokeWidth="2"
                    />
                    {/* Crew Cab Door Seams */}
                    <line
                      x1="434"
                      y1="92"
                      x2="434"
                      y2="274"
                      stroke="#111111"
                      strokeWidth="2.2"
                    />
                    <line
                      x1="542"
                      y1="164"
                      x2="542"
                      y2="274"
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                    {/* Door Handles */}
                    <rect x="404" y="206" width="22" height="6" fill="#111111" />
                    <rect x="506" y="206" width="22" height="6" fill="#111111" />
                  </g>

                  {/* Cabin Glass & Interior — Zone 02: Interior Cabin */}
                  <g
                    onClick={() => toggleZone('interior')}
                    className="cursor-pointer transition-colors duration-150"
                  >
                    {/* Front Door Window + Windshield Slope */}
                    <path
                      d="M 282 158 L 354 100 L 424 100 L 424 162 Z"
                      fill={isInterior ? '#EAB308' : '#18181B'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    {/* Rear Crew Window */}
                    <path
                      d="M 442 100 L 526 100 L 534 162 L 442 162 Z"
                      fill={isInterior ? '#EAB308' : '#18181B'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    {/* Subtle Steering / Seat Silhouette Inside Cabin */}
                    <path
                      d="M 326 156 L 340 132 M 384 158 L 396 122 L 410 122 L 404 158 M 482 158 L 494 122 L 508 122 L 502 158"
                      fill="none"
                      stroke={isInterior ? '#0B0B0C' : '#52525B'}
                      strokeWidth="2.5"
                      strokeLinecap="square"
                    />
                  </g>

                  {/* Headlight, Grille & Lower Bumper Trim — Zone 04: Headlights & Trim */}
                  <g
                    onClick={() => toggleZone('headlights')}
                    className="cursor-pointer transition-colors duration-150"
                  >
                    {/* Front Headlight Lens */}
                    <path
                      d="M 88 184 L 138 184 L 132 222 L 88 222 Z"
                      fill={isHeadlights ? '#EAB308' : '#FFFFFF'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    {/* Headlight C-Clamp LED Detail */}
                    <path
                      d="M 96 192 L 128 192 L 125 214 L 96 214"
                      fill="none"
                      stroke="#111111"
                      strokeWidth="2"
                    />
                    {/* Front Heavy-Duty Bumper & Lower Trim */}
                    <path
                      d="M 76 238 L 128 238 L 128 278 L 76 278 Z"
                      fill={isHeadlights ? '#EAB308' : '#27272A'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    {/* Rear Bumper & Taillight Trim */}
                    <path
                      d="M 702 174 L 722 174 L 724 230 L 702 230 Z"
                      fill={isHeadlights ? '#EAB308' : '#27272A'}
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M 696 244 L 732 244 L 732 278 L 696 278 Z"
                      fill={isHeadlights ? '#EAB308' : '#27272A'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    {/* Running Board / Rocker Trim */}
                    <rect
                      x="294"
                      y="276"
                      width="234"
                      height="14"
                      fill={isHeadlights ? '#EAB308' : '#27272A'}
                      stroke="#111111"
                      strokeWidth="2.5"
                    />
                  </g>

                  {/* Wheels, Tires & Fender Arches — Zone 03: Wheels & Tires */}
                  <g
                    onClick={() => toggleZone('wheels')}
                    className="cursor-pointer transition-colors duration-150"
                  >
                    {/* Front Wheel Arch */}
                    <path
                      d="M 148 276 A 72 72 0 0 1 292 276"
                      fill="none"
                      stroke={isWheels ? '#EAB308' : '#111111'}
                      strokeWidth="6"
                    />
                    {/* Rear Wheel Arch */}
                    <path
                      d="M 532 276 A 72 72 0 0 1 676 276"
                      fill="none"
                      stroke={isWheels ? '#EAB308' : '#111111'}
                      strokeWidth="6"
                    />

                    {/* Front Tire & Alloy Wheel */}
                    <circle
                      cx="220"
                      cy="284"
                      r="56"
                      fill="#0B0B0C"
                      stroke={isWheels ? '#EAB308' : '#111111'}
                      strokeWidth="4"
                    />
                    <circle
                      cx="220"
                      cy="284"
                      r="34"
                      fill={isWheels ? '#EAB308' : '#E4E4E7'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    <circle
                      cx="220"
                      cy="284"
                      r="12"
                      fill="#0B0B0C"
                      stroke="#111111"
                      strokeWidth="2"
                    />
                    <path
                      d="M 220 250 L 220 318 M 186 284 L 254 284 M 196 260 L 244 308 M 244 260 L 196 308"
                      stroke="#0B0B0C"
                      strokeWidth="2.5"
                    />

                    {/* Rear Tire & Alloy Wheel */}
                    <circle
                      cx="604"
                      cy="284"
                      r="56"
                      fill="#0B0B0C"
                      stroke={isWheels ? '#EAB308' : '#111111'}
                      strokeWidth="4"
                    />
                    <circle
                      cx="604"
                      cy="284"
                      r="34"
                      fill={isWheels ? '#EAB308' : '#E4E4E7'}
                      stroke="#111111"
                      strokeWidth="3"
                    />
                    <circle
                      cx="604"
                      cy="284"
                      r="12"
                      fill="#0B0B0C"
                      stroke="#111111"
                      strokeWidth="2"
                    />
                    <path
                      d="M 604 250 L 604 318 M 570 284 L 638 284 M 580 260 L 628 308 M 628 260 L 580 308"
                      stroke="#0B0B0C"
                      strokeWidth="2.5"
                    />
                  </g>
                </svg>

                {/* Interactive Hotspot Pins Overlaid at Exact Truck Coordinates */}
                {TARGET_ZONES.map((zone) => {
                  const active = selectedZones.includes(zone.id);
                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => toggleZone(zone.id)}
                      aria-pressed={active}
                      aria-label={`${zone.label}: ${active ? 'Selected' : 'Not selected'}`}
                      style={{
                        left: `${zone.pinPosition.x}%`,
                        top: `${zone.pinPosition.y}%`,
                      }}
                      className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-[2px] border-2 px-2 py-1 font-mono text-[11px] sm:text-xs font-bold tracking-wider transition-transform duration-150 hover:scale-105 min-h-[36px] sm:min-h-[40px] whitespace-nowrap ${
                        active
                          ? 'bg-[#EAB308] text-[#0B0B0C] border-[#0B0B0C]'
                          : 'bg-[#0B0B0C] text-white border-white hover:bg-[#EAB308] hover:text-[#0B0B0C] hover:border-[#0B0B0C]'
                      }`}
                    >
                      <span>{zone.code}</span>
                      <span className="hidden sm:inline uppercase">
                        {zone.shortTitle.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4-Zone Clickable Toggle Grid (2px Bordered, No Gaps) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 flex-1">
              {TARGET_ZONES.map((zone, idx) => {
                const active = selectedZones.includes(zone.id);
                const borderClasses = [
                  idx % 2 === 0 ? 'sm:border-r-2 border-[#111111]' : '',
                  idx < 2 ? 'border-b-2 border-[#111111]' : '',
                  idx === 2 ? 'border-b-2 sm:border-b-0 border-[#111111]' : '',
                ].join(' ');

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => toggleZone(zone.id)}
                    aria-pressed={active}
                    className={`group text-left p-5 sm:p-6 transition-colors duration-150 flex flex-col justify-between gap-4 ${borderClasses} ${
                      active
                        ? 'bg-[#EAB308] text-[#0B0B0C]'
                        : 'bg-white text-[#0B0B0C] hover:bg-zinc-100'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs sm:text-[13px] font-bold tracking-wider uppercase">
                          {zone.label}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider shrink-0 ${
                            active ? 'text-[#0B0B0C]' : 'text-[#52525B]'
                          }`}
                        >
                          {active ? (
                            <>
                              <Check className="h-3.5 w-3.5 stroke-[3]" aria-hidden="true" />
                              <span>ACTIVE</span>
                            </>
                          ) : (
                            <span>+ ADD</span>
                          )}
                        </span>
                      </div>

                      <p
                        className={`mt-3 text-sm leading-relaxed font-medium ${
                          active ? 'text-[#0B0B0C]' : 'text-[#52525B]'
                        }`}
                      >
                        {zone.summary}
                      </p>
                    </div>

                    <ul
                      className={`space-y-1.5 pt-3 border-t-2 text-xs ${
                        active
                          ? 'border-[#0B0B0C]/30 text-[#0B0B0C]'
                          : 'border-zinc-200 text-[#52525B]'
                      }`}
                    >
                      {zone.checklist.slice(0, 2).map((step) => (
                        <li key={step} className="flex items-start gap-2">
                          <span className="font-mono font-bold" aria-hidden="true">
                            ·
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Live Custom Spec Ticket & Direct SMS Dispatch */}
          <div className="lg:col-span-5 bg-[#FAFAFA] p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 border-t-2 lg:border-t-0 border-[#111111]">
            <div className="space-y-6">
              {/* Ticket Header */}
              <div className="flex items-center justify-between pb-4 border-b-2 border-[#111111]">
                <div>
                  <p className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#52525B]">
                    LIVE SHOP WORK ORDER
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold uppercase text-[#0B0B0C] mt-0.5">
                    CUSTOM SPEC TICKET
                  </h3>
                </div>
                <div className="text-right font-mono">
                  <span className="block text-xl font-bold text-[#0B0B0C] tabular-nums">
                    {activeZoneObjects.length}/4
                  </span>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#52525B]">
                    ZONES
                  </span>
                </div>
              </div>

              {/* Selected Zones Readout */}
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B0B0C] mb-2.5">
                  SELECTED TARGET ZONES
                </p>

                {activeZoneObjects.length === 0 ? (
                  <div className="border-2 border-dashed border-[#111111] bg-white p-4 text-sm text-[#52525B]">
                    No target zones selected yet. Tap any zone on the truck schematic or grid to
                    build your wash spec.
                  </div>
                ) : (
                  <ul className="divide-y-2 divide-[#111111] border-2 border-[#111111] bg-white">
                    {activeZoneObjects.map((zone) => (
                      <li
                        key={zone.id}
                        className="flex items-center justify-between gap-3 px-3.5 py-2.5"
                      >
                        <div className="min-w-0">
                          <span className="font-mono text-xs font-bold text-[#0B0B0C] block">
                            {zone.label}
                          </span>
                          <span className="text-xs text-[#52525B] block truncate">
                            {zone.summary}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleZone(zone.id)}
                          aria-label={`Remove ${zone.shortTitle}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] border border-[#111111] bg-white text-[#0B0B0C] hover:bg-[#0B0B0C] hover:text-white transition-colors"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Vehicle Model Input + Quick Presets */}
              <div>
                <label
                  htmlFor="vehicle-model-input"
                  className="block font-mono text-xs font-bold uppercase tracking-wider text-[#0B0B0C] mb-2"
                >
                  VEHICLE YEAR, MAKE &amp; MODEL
                </label>
                <input
                  id="vehicle-model-input"
                  type="text"
                  value={vehicleModel}
                  onChange={(e) => setVehicleModel(e.target.value)}
                  placeholder="e.g., 2024 Ford F-150"
                  maxLength={80}
                  className="w-full rounded-[4px] border-2 border-[#111111] bg-white px-4 py-3 text-sm font-medium text-[#0B0B0C] placeholder:text-zinc-400 focus:border-[#0B0B0C] focus:ring-0"
                />
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {QUICK_VEHICLES.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setVehicleModel(preset)}
                      className={`rounded-[2px] border border-[#111111] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        vehicleModel === preset
                          ? 'bg-[#0B0B0C] text-[#EAB308]'
                          : 'bg-white text-[#0B0B0C] hover:bg-zinc-200'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>

              {/* Preferred Day Selector (Mon–Sat) */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B0B0C]">
                    PREFERRED DAY (MON–SAT)
                  </span>
                  <span className="font-mono text-[11px] font-medium text-[#52525B]">
                    SUN CLOSED
                  </span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {PREFERRED_DAYS.map((day) => {
                    const isSelected = preferredDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setPreferredDay(day)}
                        aria-pressed={isSelected}
                        className={`rounded-[2px] border-2 border-[#111111] py-2.5 font-mono text-xs font-bold uppercase transition-colors min-h-[42px] ${
                          isSelected
                            ? 'bg-[#EAB308] text-[#0B0B0C]'
                            : 'bg-white text-[#0B0B0C] hover:bg-zinc-200'
                        }`}
                      >
                        {day}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compact Live SMS Preview */}
              <div className="border-2 border-[#111111] bg-[#0B0B0C] p-4 text-white">
                <p className="font-mono text-[10px] font-bold tracking-widest uppercase text-[#EAB308] mb-2">
                  PRE-FILLED SMS PREVIEW → {BUSINESS_INFO.phoneDisplay}
                </p>
                <p className="font-mono text-xs leading-relaxed text-zinc-200 whitespace-pre-line">
                  {smsBody}
                </p>
              </div>
            </div>

            {/* Primary Signal Yellow SMS Action + Copy Fallback */}
            <div className="space-y-2.5 pt-2">
              <a
                href={smsHref}
                className="flex w-full items-center justify-center gap-2.5 rounded-[4px] border-2 border-[#111111] bg-[#EAB308] px-5 py-4 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase text-[#0B0B0C] hover:bg-[#FACC15] transition-colors duration-150 min-h-[54px] text-center"
              >
                <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>TEXT MY CUSTOM BUILD TO {BUSINESS_INFO.phoneDisplay}</span>
              </a>

              <button
                type="button"
                onClick={handleCopySpec}
                className="flex w-full items-center justify-center gap-2 rounded-[4px] border-2 border-[#111111] bg-white px-4 py-3 font-mono text-xs font-bold tracking-wider uppercase text-[#0B0B0C] hover:bg-zinc-100 transition-colors duration-150 min-h-[44px]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#0B0B0C]" aria-hidden="true" />
                    <span>BUILD SPEC COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPY SPEC TEXT (DESKTOP)</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
