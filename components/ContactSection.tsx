'use client';

import { useMemo, useState, useSyncExternalStore, type FormEvent } from 'react';
import { MessageCircle, Camera, Share2, Trash2, Check } from 'lucide-react';
import { RevealSection } from './MotionPrimitives';

interface LocalInquiry {
  id: string;
  fullName: string;
  city: string;
  model: string;
  createdAt: string;
}

const STORAGE_KEY = 'tesla_india_local_inquiries_v1';
const STORAGE_EVENT = 'tesla-india-inquiries-updated';

const MODEL_OPTIONS = [
  'Tesla Model Y Premium RWD',
  'Tesla Model Y L Premium AWD',
  'Tesla Model 3 (Upcoming)',
  'Tesla Model S',
  'Tesla Model X',
  'Tesla Cybertruck',
  'Tesla Roadster',
];

function subscribeInquiries(onStoreChange: () => void) {
  window.addEventListener('storage', onStoreChange);
  window.addEventListener(STORAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', onStoreChange);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
}

function getInquiriesSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? '[]';
  } catch {
    return '[]';
  }
}

function getServerSnapshot(): string {
  return '[]';
}

export default function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [model, setModel] = useState(MODEL_OPTIONS[0]);
  const [contactFeedback, setContactFeedback] = useState('');
  const [shareFeedback, setShareFeedback] = useState('');

  const rawInquiries = useSyncExternalStore(
    subscribeInquiries,
    getInquiriesSnapshot,
    getServerSnapshot
  );

  const inquiries = useMemo<LocalInquiry[]>(() => {
    try {
      const parsed = JSON.parse(rawInquiries);
      return Array.isArray(parsed) ? (parsed as LocalInquiry[]) : [];
    } catch {
      return [];
    }
  }, [rawInquiries]);

  const persistInquiries = (next: LocalInquiry[]) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedCity = city.trim();
    if (!trimmedName || !trimmedCity) return;

    const newEntry: LocalInquiry = {
      id: `${Date.now()}`,
      fullName: trimmedName,
      city: trimmedCity,
      model,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    persistInquiries([newEntry, ...inquiries].slice(0, 5));
    setFullName('');
    setCity('');
    setContactFeedback('Inquiry saved locally in your browser.');
  };

  const handleDeleteInquiry = (id: string) => {
    persistInquiries(inquiries.filter((entry) => entry.id !== id));
  };

  const handleCopyLink = async () => {
    const shareUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/tesla-cars-in-india`
        : 'https://teslaindiacatalogue.in/tesla-cars-in-india';
    try {
      await navigator.clipboard.writeText(shareUrl);
      setShareFeedback('Catalogue link copied — ready to paste in your Instagram story or bio.');
    } catch {
      setShareFeedback('Catalogue link ready to share on Instagram.');
    }
  };

  const pageUrl = encodeURIComponent(
    'https://teslaindiacatalogue.in/tesla-cars-in-india'
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 py-14 md:py-20 bg-[#191C20]/75 border-t border-[#2E3135]"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Copy & Social Share */}
        <RevealSection className="lg:col-span-6 flex flex-col gap-5">
          <h2
            id="contact-heading"
            className="font-display font-bold text-3xl md:text-4xl tracking-tight text-white text-balance"
          >
            Contact &amp; Share This Catalogue
          </h2>
          <p className="text-base text-[#A9ABB1] max-w-prose leading-relaxed">
            Have questions about Tesla Model Y specifications or India EV readiness?
            Save a local inquiry or share this catalogue with fellow EV enthusiasts.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <span className="text-xs font-medium tracking-[0.08em] uppercase text-[#A9ABB1]">
              Share Catalogue
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={`https://wa.me/?text=Explore%20Tesla%20Cars%20in%20India%20-%20Model%20Y%20Price%2C%20Range%20%26%20Specs%20${pageUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-[#4ADE80] text-sm font-medium text-white"
              >
                <MessageCircle className="w-4 h-4 text-[#4ADE80]" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-[#E82127] text-sm font-medium text-white cursor-pointer"
              >
                <Camera className="w-4 h-4 text-[#E82127]" />
                <span>Instagram</span>
              </button>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-[#8ACEFF] text-sm font-medium text-white"
              >
                <Share2 className="w-4 h-4 text-[#8ACEFF]" />
                <span>Facebook</span>
              </a>

              <a
                href={`https://twitter.com/intent/tweet?text=Tesla%20Cars%20in%20India%202026%20-%20Model%20Y%20Price%20%26%20Lineup&url=${pageUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1D2024] border border-[#2E3135] hover:border-white text-sm font-medium text-white"
              >
                <Share2 className="w-4 h-4 text-white" />
                <span>X (Twitter)</span>
              </a>
            </div>
            {shareFeedback && (
              <p className="text-xs text-[#8ACEFF] inline-flex items-center gap-1.5" aria-live="polite">
                <Check className="w-3.5 h-3.5" />
                <span>{shareFeedback}</span>
              </p>
            )}
          </div>

          {/* Saved Local Inquiries Preview */}
          {inquiries.length > 0 && (
            <div className="mt-4 pt-5 border-t border-[#2E3135] flex flex-col gap-2.5">
              <span className="text-xs font-medium text-[#A9ABB1]">
                Saved in your browser ({inquiries.length})
              </span>
              <div className="flex flex-col gap-2">
                {inquiries.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-[#1D2024] border border-[#2E3135]"
                  >
                    <div className="min-w-0 text-xs">
                      <p className="text-white font-medium truncate">
                        {entry.fullName} · {entry.city}
                      </p>
                      <p className="text-[#A9ABB1] truncate">
                        {entry.model} · {entry.createdAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove inquiry from ${entry.fullName}`}
                      onClick={() => handleDeleteInquiry(entry.id)}
                      className="text-[#A9ABB1] hover:text-[#FFB4AB] p-1 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </RevealSection>

        {/* Right Inquiry Form */}
        <RevealSection delay={0.08} className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-[#1D2024] border border-[#2E3135] p-6 flex flex-col gap-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#A9ABB1]">Full Name</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="rounded-lg bg-[#191C20] border border-[#2E3135] text-white text-sm px-3.5 py-2.5 focus:outline-none focus:border-[#E82127] transition-colors"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-medium text-[#A9ABB1]">City in India</span>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai, Maharashtra"
                  className="rounded-lg bg-[#191C20] border border-[#2E3135] text-white text-sm px-3.5 py-2.5 focus:outline-none focus:border-[#E82127] transition-colors"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-[#A9ABB1]">Model of Interest</span>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="rounded-lg bg-[#191C20] border border-[#2E3135] text-white text-sm px-3.5 py-2.5 focus:outline-none focus:border-[#E82127] transition-colors"
              >
                {MODEL_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#191C20] text-white">
                    {opt}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="btn-shine inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium cursor-pointer shadow-[0_8px_24px_-8px_rgba(232,33,39,0.5)]"
            >
              Save Local Inquiry
            </button>

            {contactFeedback && (
              <p className="text-xs text-[#4ADE80]" aria-live="polite">
                {contactFeedback}
              </p>
            )}
          </form>
        </RevealSection>
      </div>
    </section>
  );
}
