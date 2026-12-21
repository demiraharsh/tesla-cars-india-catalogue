'use client';

import { MARQUEE_ITEMS } from '@/lib/models';

export default function ModelMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Tesla vehicle lineup marquee"
      className="marquee-wrap relative w-full overflow-hidden border-b border-[#2E3135] bg-[#191C20]/85 backdrop-blur-sm py-3.5 select-none"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[#191C20] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[#191C20] to-transparent z-10"
      />

      <div className="animate-marquee flex items-center gap-10 pr-10">
        {repeated.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className="flex items-center gap-3 whitespace-nowrap shrink-0"
          >
            <span className="font-display font-semibold text-sm tracking-[0.06em] uppercase text-white/90">
              {item.name}
            </span>
            <span aria-hidden="true" className="text-[#E82127] text-sm">
              ·
            </span>
            <span className="font-mono text-xs text-[#A9ABB1] tabular-nums">
              {item.spec}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
