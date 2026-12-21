'use client';

import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, SearchX, ArrowRight } from 'lucide-react';
import { TESLA_MODELS, type VehicleModel } from '@/lib/models';
import { RevealSection } from './MotionPrimitives';
import VehicleCard from './VehicleCard';
import ModelDetailModal from './ModelDetailModal';

type FilterKey = 'all' | 'india' | 'upcoming' | 'awd' | 'suv';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All Models (7)' },
  { key: 'india', label: 'India Lineup' },
  { key: 'upcoming', label: 'Upcoming / Global' },
  { key: 'awd', label: 'AWD / Tri-Motor' },
  { key: 'suv', label: 'SUV & Truck' },
];

export default function CatalogueSection() {
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [selectedModel, setSelectedModel] = useState<VehicleModel | null>(null);

  const filteredModels = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TESLA_MODELS.filter((model) => {
      const matchesFilter =
        activeFilter === 'all' ||
        (activeFilter === 'india' && model.category === 'india') ||
        (activeFilter === 'upcoming' && model.category === 'upcoming') ||
        (activeFilter === 'awd' && model.drivetrain === 'awd') ||
        (activeFilter === 'suv' && model.bodyType === 'suv');

      const matchesQuery =
        !q ||
        model.searchText.includes(q) ||
        model.name.toLowerCase().includes(q) ||
        model.description.toLowerCase().includes(q);

      return matchesFilter && matchesQuery;
    });
  }, [query, activeFilter]);

  const indiaModels = useMemo(
    () => filteredModels.filter((m) => m.category === 'india'),
    [filteredModels]
  );

  const globalModels = useMemo(
    () => filteredModels.filter((m) => m.category === 'upcoming'),
    [filteredModels]
  );

  const resetFilters = () => {
    setQuery('');
    setActiveFilter('all');
  };

  return (
    <>
      {/* Search & Filter Toolbar */}
      <section
        aria-label="Search and Filter Tesla Catalogue"
        className="relative z-10 bg-[#191C20] border-b border-[#2E3135] py-5"
      >
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="flex items-center w-full lg:max-w-md bg-[#1D2024] border border-[#2E3135] rounded-lg px-3.5 py-2 focus-within:border-[#E82127] transition-colors"
          >
            <Search className="w-4 h-4 text-[#A9ABB1] mr-2.5 shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search Tesla cars in India"
              placeholder="Search Model Y, Cybertruck, AWD, 7-seater..."
              className="w-full bg-transparent text-sm text-white placeholder-[#A9ABB1] focus:outline-none"
            />
            <button
              type="submit"
              className="btn-shine ml-2 px-3.5 py-1.5 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Search
            </button>
          </form>

          {/* Interactive Filter Controls */}
          <div
            role="group"
            aria-label="Filter vehicles by category"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setActiveFilter(filter.key)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'text-white'
                      : 'text-[#A9ABB1] hover:text-white bg-[#1D2024] border border-[#2E3135]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#C00015] shadow-[0_4px_16px_rgba(232,33,39,0.4)]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* India Lineup Section */}
      {indiaModels.length > 0 && (
        <section
          id="india-lineup"
          aria-labelledby="india-lineup-heading"
          className="relative z-10 py-14 md:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
            <RevealSection>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h2
                    id="india-lineup-heading"
                    className="font-display font-bold text-3xl md:text-4xl tracking-tight text-white text-balance"
                  >
                    Tesla Model Y Lineup for India
                  </h2>
                  <p className="text-base text-[#A9ABB1] max-w-prose leading-relaxed">
                    Built for Indian urban commutes and intercity expressways with high
                    ground clearance, HEPA filtration, and panoramic acoustic glass.
                  </p>
                </div>
                <a
                  href="#compare"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8ACEFF] hover:underline whitespace-nowrap self-start md:self-auto"
                >
                  <span>Compare Model Y Variants</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </RevealSection>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              {indiaModels.map((model, idx) => (
                <RevealSection key={model.id} delay={idx * 0.08} className="h-full">
                  <VehicleCard
                    model={model}
                    featured
                    onInspect={setSelectedModel}
                  />
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming & Global Models Section */}
      {globalModels.length > 0 && (
        <section
          id="global-models"
          aria-labelledby="global-models-heading"
          className="relative z-10 py-14 md:py-20 bg-[#191C20]/70 border-y border-[#2E3135]"
        >
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-10">
            <RevealSection>
              <div className="flex flex-col gap-2">
                <h2
                  id="global-models-heading"
                  className="font-display font-bold text-3xl md:text-4xl tracking-tight text-white text-balance"
                >
                  Upcoming &amp; Global Tesla Models
                </h2>
                <p className="text-base text-[#A9ABB1] max-w-prose leading-relaxed">
                  Explore Tesla’s global electric sedans, flagship SUVs, and performance
                  icons anticipated for future India expansion.
                </p>
              </div>
            </RevealSection>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {globalModels.map((model, idx) => (
                <RevealSection key={model.id} delay={(idx % 3) * 0.07} className="h-full">
                  <VehicleCard model={model} onInspect={setSelectedModel} />
                </RevealSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Empty Search State */}
      {filteredModels.length === 0 && (
        <section className="relative z-10 py-20 px-4 md:px-6">
          <div className="max-w-lg mx-auto p-10 rounded-xl bg-[#1D2024] border border-[#2E3135] text-center flex flex-col items-center gap-4">
            <SearchX className="w-10 h-10 text-[#A9ABB1]" />
            <p className="font-display font-semibold text-xl text-white">
              No Tesla models match your filter
            </p>
            <p className="text-sm text-[#A9ABB1]">
              Try clearing your search or switching back to All Models.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="btn-shine px-5 py-2.5 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        </section>
      )}

      <ModelDetailModal
        model={selectedModel}
        onClose={() => setSelectedModel(null)}
      />
    </>
  );
}
