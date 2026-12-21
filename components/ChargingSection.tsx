'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { Zap, Home } from 'lucide-react';
import { AnimatedCounter, RevealSection, TiltCard } from './MotionPrimitives';

export default function ChargingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={sectionRef}
      id="charging"
      aria-labelledby="charging-heading"
      className="relative z-10 py-14 md:py-20 bg-[#191C20]/75 border-y border-[#2E3135] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Parallax Supercharger Showcase */}
        <RevealSection className="lg:col-span-6">
          <div className="group relative rounded-xl overflow-hidden border border-[#2E3135] bg-[#0B0E12] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)]">
            <motion.div
              style={prefersReduced ? undefined : { y: imageY }}
              className="relative aspect-video w-full scale-110"
            >
              <Image
                src="/images/supercharger_hub.jpg"
                alt="Tesla V4 Supercharger fast charging station stalls at night in an urban Indian hub"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-[transform,filter] duration-700 group-hover:scale-105 group-hover:saturate-[1.2] group-hover:brightness-105"
              />
            </motion.div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E12]/65 via-transparent to-transparent"
            />
            <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/90">
              <span className="font-display font-semibold">V4 Supercharger Network</span>
              <span className="font-mono text-[#8ACEFF] tabular-nums">CCS2 · 250 kW</span>
            </div>
          </div>
        </RevealSection>

        {/* Charging Specs Copy */}
        <RevealSection delay={0.1} className="lg:col-span-6 flex flex-col gap-6">
          <h2
            id="charging-heading"
            className="font-display font-bold text-3xl md:text-4xl tracking-tight text-white text-balance"
          >
            Tesla Supercharger &amp; Home Charging in India
          </h2>
          <p className="text-base text-[#A9ABB1] leading-relaxed">
            Effortless daily charging at home combined with ultra-fast CCS2 highway
            top-ups across Mumbai, Delhi NCR, Bengaluru, and Pune corridors.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
            <TiltCard className="p-5 rounded-xl bg-[#1D2024] border border-[#2E3135] hover:border-[#E82127]/50 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#8ACEFF]">
                <Zap className="w-4 h-4" aria-hidden="true" />
                <h3 className="font-display font-semibold text-base text-white">
                  V4 Supercharger
                </h3>
              </div>
              <p className="font-mono font-bold text-base text-white">
                Up to <AnimatedCounter value={250} suffix=" kW DC" />
              </p>
              <p className="text-sm text-[#A9ABB1] leading-relaxed">
                Add up to 267 km of Model Y range in just 15 minutes.
              </p>
            </TiltCard>

            <TiltCard className="p-5 rounded-xl bg-[#1D2024] border border-[#2E3135] hover:border-[#E82127]/50 flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[#E82127]">
                <Home className="w-4 h-4" aria-hidden="true" />
                <h3 className="font-display font-semibold text-base text-white">
                  Wall Connector
                </h3>
              </div>
              <p className="font-mono font-bold text-base text-white">
                <AnimatedCounter value={11} suffix=" kW AC Home" />
              </p>
              <p className="text-sm text-[#A9ABB1] leading-relaxed">
                Wake up to a 100% charged battery every morning via 3-phase home supply.
              </p>
            </TiltCard>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
