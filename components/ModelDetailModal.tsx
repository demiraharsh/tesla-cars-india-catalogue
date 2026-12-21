'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, Zap } from 'lucide-react';
import { PAINT_FINISHES, type VehicleModel } from '@/lib/models';

interface ModelDetailModalProps {
  model: VehicleModel | null;
  onClose: () => void;
}

function ModelModalPanel({
  model,
  onClose,
}: {
  model: VehicleModel;
  onClose: () => void;
}) {
  const [selectedFinishId, setSelectedFinishId] = useState('studio');

  const activeFinish =
    PAINT_FINISHES.find((f) => f.id === selectedFinishId) ?? PAINT_FINISHES[0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 12 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-xl rounded-xl bg-[#1D2024] border border-white/[0.12] overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.8)]"
    >
      {/* Modal Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2E3135] bg-[#191C20]">
        <div>
          <p className="font-mono text-[11px] text-[#A9ABB1]">
            {model.categoryLabel} · {model.drivetrainLabel}
          </p>
          <h3
            id="model-modal-title"
            className="font-display font-semibold text-xl text-white mt-0.5"
          >
            {model.name}
          </h3>
        </div>
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-[#272A2E] hover:bg-[#323539] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Modal Body */}
      <div className="p-6 flex flex-col gap-5 max-h-[82vh] overflow-y-auto">
        <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-[#2E3135] bg-[#0B0E12]">
          <Image
            src={model.image}
            alt={model.alt}
            fill
            sizes="(max-width: 640px) 100vw, 560px"
            referrerPolicy="no-referrer"
            style={{ filter: activeFinish.filterCss }}
            className="object-cover transition-[filter,transform] duration-500"
          />
        </div>

        {/* Paint finish preview switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-[#A9ABB1]">
            Finish preview:{' '}
            <span className="text-white font-medium">{activeFinish.name}</span>
          </span>
          <div className="flex items-center gap-2" role="group" aria-label="Preview paint finish">
            {PAINT_FINISHES.map((finish) => (
              <button
                key={finish.id}
                type="button"
                title={finish.name}
                aria-label={`Preview ${finish.name}`}
                onClick={() => setSelectedFinishId(finish.id)}
                className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                  selectedFinishId === finish.id
                    ? 'border-[#E82127] scale-110'
                    : 'border-white/25 hover:scale-105'
                }`}
                style={{ backgroundColor: finish.swatch }}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-mono font-bold text-lg text-[#8ACEFF] tabular-nums">
            {model.priceDisplay}
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#A9ABB1]">
            <Zap className="w-3.5 h-3.5 text-[#E82127]" />
            <span>Up to {model.peakChargingKw} kW DC</span>
          </span>
        </div>

        <p className="text-sm text-[#A9ABB1] leading-relaxed">{model.description}</p>

        {/* Spec Matrix */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-lg bg-[#191C20] border border-[#2E3135]">
          <div>
            <span className="block text-[11px] text-[#A9ABB1]">Range</span>
            <span className="font-mono font-bold text-sm text-white tabular-nums">
              {model.rangeKm.toLocaleString('en-IN')} km
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-[#A9ABB1]">0–100 km/h</span>
            <span className="font-mono font-bold text-sm text-white tabular-nums">
              {model.zeroToHundred.toFixed(1)} sec
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-[#A9ABB1]">Top Speed</span>
            <span className="font-mono font-bold text-sm text-white tabular-nums">
              {model.topSpeedKmh} km/h
            </span>
          </div>
          <div>
            <span className="block text-[11px] text-[#A9ABB1]">Seating</span>
            <span className="font-mono font-bold text-sm text-white">
              {model.seating}
            </span>
          </div>
        </div>

        <p className="text-xs text-[#A9ABB1]">
          Highlights:{' '}
          <span className="text-[#E1E2E8]">{model.features.join(' · ')}</span>
        </p>

        <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#2E3135]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-[#272A2E] hover:bg-[#323539] text-[#E1E2E8] text-sm font-medium transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href="#compare"
            onClick={onClose}
            className="btn-shine inline-flex items-center gap-1.5 px-5 py-2 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium"
          >
            <span>Compare Specs</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function ModelDetailModal({ model, onClose }: ModelDetailModalProps) {
  useEffect(() => {
    if (!model) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [model, onClose]);

  return (
    <AnimatePresence>
      {model && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="model-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0B0E12]/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <ModelModalPanel key={model.id} model={model} onClose={onClose} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
