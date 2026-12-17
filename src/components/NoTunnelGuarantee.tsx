import { NO_TUNNEL_GUARANTEE } from '../data/salmeronData';

export function NoTunnelGuarantee() {
  return (
    <section
      id="standards"
      className="bg-white text-[#0B0B0C] border-b-2 border-[#111111] scroll-mt-[68px]"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 px-5 py-10 sm:px-8 lg:px-12 border-b-2 border-[#111111]">
          <div>
            <p className="font-mono text-xs font-bold tracking-[0.14em] text-[#52525B] uppercase mb-3">
              HAND-WASH PRECISION VS. AUTOMATED CONVEYORS
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-[1.05] tracking-tight text-[#0B0B0C] uppercase">
              THE NO-TUNNEL GUARANTEE
            </h2>
          </div>

          <p className="font-mono text-xs font-semibold text-[#52525B] max-w-md uppercase">
            FOUR NON-NEGOTIABLE STANDARDS THAT PROTECT YOUR CLEARCOAT, WHEELS, AND TRIM.
          </p>
        </div>

        {/* 4-Cell Crisp 2px Bordered Spec Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2">
          {NO_TUNNEL_GUARANTEE.map((item, idx) => {
            const cellBorderClass = [
              idx % 2 === 0 ? 'md:border-r-2 border-[#111111]' : '',
              idx < 2 ? 'border-b-2 border-[#111111]' : '',
              idx === 2 ? 'border-b-2 md:border-b-0 border-[#111111]' : '',
            ].join(' ');

            return (
              <div
                key={item.code}
                className={`p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 bg-white ${cellBorderClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 pb-4 border-b-2 border-[#111111]">
                    <h3 className="font-mono text-sm sm:text-base font-bold tracking-wider uppercase text-[#0B0B0C]">
                      {item.label}
                    </h3>
                    <span className="font-mono text-xs font-bold bg-[#EAB308] text-[#0B0B0C] px-2 py-0.5 rounded-[2px] border border-[#111111] shrink-0">
                      HAND SPEC
                    </span>
                  </div>

                  {/* Salmeron Standard */}
                  <div className="mt-5">
                    <p className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#0B0B0C] mb-1.5">
                      SALMERON AUTO SPA STANDARD
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#0B0B0C] font-medium">
                      {item.salmeronSpec}
                    </p>
                  </div>
                </div>

                {/* Drive-Thru Contrast */}
                <div className="border-t-2 border-zinc-200 pt-4">
                  <p className="font-mono text-[11px] font-bold tracking-wider uppercase text-[#52525B] mb-1">
                    DRIVE-THRU TUNNEL RISK
                  </p>
                  <p className="text-sm leading-relaxed text-[#52525B]">
                    {item.tunnelProblem}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
