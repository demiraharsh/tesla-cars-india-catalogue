'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/models';
import { RevealSection } from './MotionPrimitives';

export default function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative z-10 py-14 md:py-20"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-6 flex flex-col gap-10">
        <RevealSection>
          <div className="flex flex-col gap-2">
            <h2
              id="faq-heading"
              className="font-display font-bold text-3xl md:text-4xl tracking-tight text-white text-balance"
            >
              Frequently Asked Questions About Tesla Cars in India
            </h2>
            <p className="text-base text-[#A9ABB1] leading-relaxed">
              Clear answers on India pricing, charging standards, and upcoming Tesla
              models.
            </p>
          </div>
        </RevealSection>

        <RevealSection delay={0.06}>
          <div className="flex flex-col gap-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl bg-[#1D2024] border transition-colors duration-200 overflow-hidden ${
                    isOpen ? 'border-[#E82127]/45' : 'border-[#2E3135] hover:border-[#5C5E63]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-[#272A2E]/60 transition-colors cursor-pointer"
                  >
                    <h2 className="font-display font-semibold text-base text-white">
                      {item.question}
                    </h2>
                    <ChevronDown
                      className={`w-5 h-5 text-[#A9ABB1] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#E82127]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`${item.id}-panel`}
                        key="content"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-5 pt-2 border-t border-[#2E3135]">
                          <p className="text-sm text-[#A9ABB1] leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
