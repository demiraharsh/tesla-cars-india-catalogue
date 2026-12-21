'use client';

import Image from 'next/image';
import { ArrowRight, Zap, ArrowLeftRight } from 'lucide-react';
import type { VehicleModel } from '@/lib/models';
import { AnimatedCounter, TiltCard } from './MotionPrimitives';

interface VehicleCardProps {
  model: VehicleModel;
  featured?: boolean;
  onInspect: (model: VehicleModel) => void;
}

export default function VehicleCard({
  model,
  featured = false,
  onInspect,
}: VehicleCardProps) {
  const isCrore = model.priceLakhs >= 100;

  return (
    <article
      id={`tesla-${model.id}`}
      className="h-full"
    >
      <TiltCard className="group flex flex-col justify-between h-full bg-[#1D2024] rounded-xl border border-[#2E3135] hover:border-[#E82127]/50 overflow-hidden">
        <div className="flex flex-col flex-1">
          {/* Image container with zoom + color shift on hover */}
          <div className="relative aspect-video w-full bg-[#0B0E12] overflow-hidden border-b border-[#2E3135]">
            <Image
              src={model.image}
              alt={model.alt}
              fill
              loading="lazy"
              sizes={
                featured
                  ? '(max-width: 1024px) 100vw, 50vw'
                  : '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
              }
              referrerPolicy="no-referrer"
              className="object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.08] group-hover:saturate-[1.32] group-hover:contrast-[1.08] group-hover:brightness-[1.06]"
            />

            {/* Subtle color-shift cinematic wash on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-soft-light bg-gradient-to-tr from-[#E82127]/40 via-transparent to-[#8ACEFF]/40"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E12]/55 via-transparent to-transparent"
            />

            {/* Subtle top hairline glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#E82127] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            />
          </div>

          {/* Content Body */}
          <div className={`${featured ? 'p-6' : 'p-5'} flex flex-col gap-4 flex-1`}>
            <header className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#A9ABB1] truncate">
                  {featured ? model.slug : model.categoryLabel}
                </p>
                <h3
                  className={`font-display font-semibold text-white mt-1 ${
                    featured ? 'text-2xl leading-tight' : 'text-xl leading-snug'
                  }`}
                >
                  {model.name}
                </h3>
              </div>

              <p
                className={`font-mono font-bold text-sm tabular-nums whitespace-nowrap shrink-0 mt-1 ${
                  featured
                    ? 'text-[#8ACEFF]'
                    : model.accentColor === 'red'
                      ? 'text-[#FFB4AB]'
                      : 'text-[#8ACEFF]'
                }`}
              >
                {isCrore ? (
                  <AnimatedCounter
                    value={model.priceLakhs / 100}
                    decimals={2}
                    prefix="₹"
                    suffix=" Cr Est."
                  />
                ) : (
                  <AnimatedCounter
                    value={model.priceLakhs}
                    decimals={1}
                    prefix="₹"
                    suffix="L Est."
                  />
                )}
              </p>
            </header>

            <p className="text-sm text-[#A9ABB1] leading-relaxed">
              {model.description}
            </p>

            {/* Telemetry Strip with Animated Counters */}
            <div
              className={`grid ${
                featured ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'
              } gap-3 py-3.5 px-4 rounded-lg bg-[#191C20] border border-[#2E3135] mt-auto`}
            >
              <div>
                <span className="block text-[11px] text-[#A9ABB1]">
                  Range ({model.rangeLabel})
                </span>
                <span className="font-mono font-bold text-sm text-white">
                  <AnimatedCounter value={model.rangeKm} suffix=" km" />
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A9ABB1]">0–100 km/h</span>
                <span className="font-mono font-bold text-sm text-white">
                  <AnimatedCounter
                    value={model.zeroToHundred}
                    decimals={1}
                    suffix=" s"
                  />
                </span>
              </div>
              <div>
                <span className="block text-[11px] text-[#A9ABB1]">Top Speed</span>
                <span className="font-mono font-bold text-sm text-white">
                  <AnimatedCounter value={model.topSpeedKmh} suffix=" km/h" />
                </span>
              </div>
              {featured && (
                <div>
                  <span className="block text-[11px] text-[#A9ABB1]">Seating</span>
                  <span className="font-mono font-bold text-sm text-white whitespace-nowrap">
                    {model.seating}
                  </span>
                </div>
              )}
            </div>

            {/* Clean unboxed spec metadata with subtle typographic separators (no pill clutter) */}
            {featured && (
              <p className="text-xs text-[#A9ABB1] leading-relaxed">
                {model.features.join(' · ')}
              </p>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <footer
          className={`${
            featured ? 'px-6 py-4' : 'px-5 py-3.5'
          } bg-[#191C20] border-t border-[#2E3135] flex items-center justify-between gap-4`}
        >
          {featured ? (
            <a
              href={model.id === 'model-y-rwd' ? '#charging' : '#compare'}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A9ABB1] hover:text-white transition-colors whitespace-nowrap"
            >
              {model.id === 'model-y-rwd' ? (
                <>
                  <Zap className="w-3.5 h-3.5 text-[#8ACEFF]" />
                  <span>Supercharger Ready</span>
                </>
              ) : (
                <>
                  <ArrowLeftRight className="w-3.5 h-3.5 text-[#E82127]" />
                  <span>Compare vs RWD</span>
                </>
              )}
            </a>
          ) : (
            <span className="text-xs text-[#A9ABB1] truncate">
              {model.seating} · {model.drivetrainLabel}
            </span>
          )}

          <button
            type="button"
            onClick={() => onInspect(model)}
            className={
              featured
                ? 'btn-shine inline-flex items-center gap-1.5 px-4 py-2 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E82127]'
                : 'inline-flex items-center gap-1 text-sm font-medium text-white hover:text-[#E82127] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E82127] rounded'
            }
          >
            <span>{featured ? 'View Full Specs' : 'Specs'}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </footer>
      </TiltCard>
    </article>
  );
}
