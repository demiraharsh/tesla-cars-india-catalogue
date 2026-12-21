'use client';

import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { TESLA_MODELS } from '@/lib/models';
import { RevealSection } from './MotionPrimitives';

type MetricTab = 'range' | 'speed' | 'acceleration' | 'charging';

const METRIC_TABS: { key: MetricTab; label: string; unit: string }[] = [
  { key: 'range', label: 'WLTP Range', unit: 'km' },
  { key: 'speed', label: 'Top Speed', unit: 'km/h' },
  { key: 'acceleration', label: '0–100 km/h Quickness', unit: 'sec' },
  { key: 'charging', label: 'Peak Charging', unit: 'kW' },
];

const DEFAULT_COMPARE_IDS = ['model-y-rwd', 'model-y-l-awd', 'model-3', 'cybertruck'];

export default function CompareSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_COMPARE_IDS);
  const [activeMetric, setActiveMetric] = useState<MetricTab>('range');
  const prefersReduced = useReducedMotion();

  const toggleModel = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 2) return prev; // keep at least 2 models compared
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const comparedModels = useMemo(
    () => TESLA_MODELS.filter((m) => selectedIds.includes(m.id)),
    [selectedIds]
  );

  const barMetrics = useMemo(() => {
    const maxRange = 1000;
    const maxSpeed = 400;
    const maxCharge = 350;

    return comparedModels.map((m) => {
      let ratio = 0;
      let valueLabel = '';
      if (activeMetric === 'range') {
        ratio = m.rangeKm / maxRange;
        valueLabel = `${m.rangeKm.toLocaleString('en-IN')} km`;
      } else if (activeMetric === 'speed') {
        ratio = m.topSpeedKmh / maxSpeed;
        valueLabel = `${m.topSpeedKmh} km/h`;
      } else if (activeMetric === 'acceleration') {
        // Faster time = fuller bar (inverse scale from 1.9s best)
        ratio = Math.min(1, Math.max(0.22, 1 - (m.zeroToHundred - 1.9) / 5.4));
        valueLabel = `${m.zeroToHundred.toFixed(1)} sec`;
      } else {
        ratio = m.peakChargingKw / maxCharge;
        valueLabel = `${m.peakChargingKw} kW`;
      }
      return {
        model: m,
        ratio: Math.max(0.12, Math.min(1, ratio)),
        valueLabel,
      };
    });
  }, [comparedModels, activeMetric]);

  return (
    <section
      id="compare"
      aria-labelledby="compare-heading"
      className="relative z-10 py-14 md:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <RevealSection>
          <div className="flex flex-col gap-3">
            <h2
              id="compare-heading"
              className="font-display font-bold text-3xl md:text-4xl tracking-tight text-white text-balance"
            >
              Compare Tesla India Models
            </h2>
            <p className="text-base text-[#A9ABB1] max-w-prose leading-relaxed">
              Side-by-side comparison of India-bound Model Y variants against global Tesla
              benchmarks. Select any 2 to 4 models below.
            </p>
          </div>
        </RevealSection>

        {/* Interactive Model Picker */}
        <RevealSection delay={0.05}>
          <div
            role="group"
            aria-label="Choose models to compare"
            className="flex flex-wrap items-center gap-2"
          >
            {TESLA_MODELS.map((m) => {
              const active = selectedIds.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleModel(m.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer border ${
                    active
                      ? 'bg-[#C00015] border-[#E82127] text-white shadow-[0_0_16px_rgba(232,33,39,0.3)]'
                      : 'bg-[#1D2024] border-[#2E3135] text-[#A9ABB1] hover:text-white hover:border-[#5C5E63]'
                  }`}
                >
                  {m.shortName}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Animated Fill-Up Comparison Bars */}
        <RevealSection delay={0.08}>
          <div className="rounded-xl bg-[#1D2024] border border-[#2E3135] p-6 flex flex-col gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-semibold text-lg text-white">
                  Visual Performance Comparison
                </h3>
                <p className="text-xs text-[#A9ABB1] mt-0.5">
                  Bars animate smoothly into view based on real vehicle specs.
                </p>
              </div>
              <div
                role="tablist"
                aria-label="Comparison metric"
                className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[#191C20] border border-[#2E3135]"
              >
                {METRIC_TABS.map((tab) => {
                  const isActive = activeMetric === tab.key;
                  return (
                    <button
                      key={tab.key}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveMetric(tab.key)}
                      className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#C00015] text-white'
                          : 'text-[#A9ABB1] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col gap-4">
              {barMetrics.map(({ model, ratio, valueLabel }, idx) => (
                <div key={`${model.id}-${activeMetric}`} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#E1E2E8]">{model.name}</span>
                    <span className="font-mono font-bold text-[#8ACEFF] tabular-nums">
                      {valueLabel}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-[#191C20] border border-[#2E3135] overflow-hidden">
                    <motion.div
                      initial={prefersReduced ? { scaleX: ratio } : { scaleX: 0 }}
                      whileInView={{ scaleX: ratio }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        duration: 0.9,
                        delay: idx * 0.08,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      style={{ transformOrigin: '0% 50%' }}
                      className={`h-full w-full rounded-full ${
                        model.category === 'india'
                          ? 'bg-gradient-to-r from-[#C00015] via-[#E82127] to-[#FF6A6F] shadow-[0_0_12px_rgba(232,33,39,0.6)]'
                          : 'bg-gradient-to-r from-[#004B6F] via-[#3A9BE0] to-[#8ACEFF]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Full Specification Comparison Table */}
        <RevealSection delay={0.12}>
          <div className="w-full overflow-x-auto rounded-xl border border-[#2E3135] bg-[#1D2024]">
            <table className="w-full text-left border-collapse min-w-[640px]">
              <thead className="bg-[#191C20] border-b border-[#2E3135]">
                <tr>
                  <th
                    scope="col"
                    className="px-6 py-4 text-[#A9ABB1] text-xs font-medium tracking-wider uppercase"
                  >
                    Specification
                  </th>
                  {comparedModels.map((model) => (
                    <th
                      key={model.id}
                      scope="col"
                      className="px-6 py-4 text-white font-display font-semibold text-base whitespace-nowrap"
                    >
                      {model.shortName}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2E3135]">
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">Est. India Price</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className={`px-6 py-4 font-mono font-bold text-sm tabular-nums whitespace-nowrap ${
                        model.category === 'india' ? 'text-[#8ACEFF]' : 'text-white'
                      }`}
                    >
                      {model.priceDisplay.replace(' Est.', '')}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">WLTP / Est. Range</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className="px-6 py-4 text-white font-mono font-bold text-sm tabular-nums whitespace-nowrap"
                    >
                      {model.rangeKm.toLocaleString('en-IN')} km
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">0–100 km/h</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className="px-6 py-4 text-white font-mono font-bold text-sm tabular-nums whitespace-nowrap"
                    >
                      {model.zeroToHundred.toFixed(1)} sec
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">Top Speed</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className="px-6 py-4 text-white font-mono font-bold text-sm tabular-nums whitespace-nowrap"
                    >
                      {model.topSpeedKmh} km/h
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">Drivetrain</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className="px-6 py-4 text-[#E1E2E8] text-sm whitespace-nowrap"
                    >
                      {model.drivetrainLabel}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">Seating Capacity</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className="px-6 py-4 text-white font-mono font-bold text-sm tabular-nums whitespace-nowrap"
                    >
                      {model.seating}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-[#272A2E]/60 transition-colors">
                  <td className="px-6 py-4 text-[#A9ABB1] text-sm">Peak Charging</td>
                  {comparedModels.map((model) => (
                    <td
                      key={model.id}
                      className="px-6 py-4 text-[#8ACEFF] font-mono font-bold text-sm tabular-nums whitespace-nowrap"
                    >
                      {model.peakChargingKw} kW DC
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
