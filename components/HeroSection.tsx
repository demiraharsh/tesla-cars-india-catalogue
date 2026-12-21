'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AnimatedCounter } from './MotionPrimitives';

const HEADLINE_WORDS = ['Tesla', 'Cars', 'in', 'India:', 'Model', 'Y', '&', 'Electric', 'Lineup'];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Lightweight compositor-only parallax transforms
  const bgGlowY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const carParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const carScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative bg-[#0B0E12] border-b border-[#2E3135] overflow-hidden"
    >
      {/* Parallax atmospheric lighting layer */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgGlowY }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-32 right-[8%] w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(232,33,39,0.16),transparent_65%)] blur-2xl" />
        <div className="absolute -bottom-24 left-[-6%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(138,206,255,0.1),transparent_65%)] blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy Column */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <p className="text-xs font-medium tracking-[0.12em] text-[#A9ABB1] uppercase">
            2026 India EV Catalogue · Launch Edition
          </p>

          <h1
            id="hero-heading"
            className="font-display font-bold text-[clamp(2.2rem,4.3vw,3.65rem)] leading-[1.08] tracking-[-0.03em] text-white text-balance"
          >
            {HEADLINE_WORDS.map((word, index) => (
              <motion.span
                key={`${word}-${index}`}
                initial={prefersReduced ? false : { opacity: 0.01, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.055,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`inline-block mr-[0.26em] ${
                  word === 'Model' || word === 'Y' ? 'text-white' : ''
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0.01, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-base md:text-lg text-[#A9ABB1] max-w-prose leading-relaxed"
          >
            Discover Tesla electric vehicles engineered for Indian roads. Compare the
            flagship{' '}
            <a
              href="#tesla-model-y-premium-rwd"
              className="text-white underline decoration-[#E82127] underline-offset-4 hover:text-[#E82127] transition-colors"
            >
              Model Y Premium RWD
            </a>{' '}
            and{' '}
            <a
              href="#tesla-model-y-l-premium-awd"
              className="text-white underline decoration-[#E82127] underline-offset-4 hover:text-[#E82127] transition-colors"
            >
              Model Y L Premium AWD
            </a>{' '}
            alongside upcoming global icons.
          </motion.p>

          {/* Animated Hero Key Metrics */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.01, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-3 gap-4 py-5 border-y border-[#2E3135]"
          >
            <div>
              <p className="font-mono font-bold text-lg md:text-xl text-white">
                <AnimatedCounter value={600} suffix=" km" />
              </p>
              <p className="text-xs text-[#A9ABB1] mt-0.5">WLTP Range</p>
            </div>
            <div>
              <p className="font-mono font-bold text-lg md:text-xl text-white">
                <AnimatedCounter value={64.0} decimals={1} prefix="₹" suffix="L" />
              </p>
              <p className="text-xs text-[#A9ABB1] mt-0.5">Est. Starting</p>
            </div>
            <div>
              <p className="font-mono font-bold text-lg md:text-xl text-[#8ACEFF]">
                <AnimatedCounter value={250} suffix=" kW" />
              </p>
              <p className="text-xs text-[#A9ABB1] mt-0.5">Supercharging</p>
            </div>
          </motion.div>

          {/* CTAs with shine sweep & scale */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0.01, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4"
          >
            <a
              href="#india-lineup"
              className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium whitespace-nowrap shadow-[0_8px_28px_-6px_rgba(232,33,39,0.5)]"
            >
              <span>Explore Model Y</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#compare"
              className="btn-shine inline-flex items-center justify-center px-6 py-3 rounded bg-[#272A2E] hover:bg-[#323539] text-[#E1E2E8] border border-[#2E3135] hover:border-[#5C5E63] text-sm font-medium whitespace-nowrap"
            >
              Compare Models
            </a>
          </motion.div>
        </div>

        {/* Right Hero Vehicle Showcase with Slide-In, Slow Zoom & Headlight Glow */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0.01, x: 56, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <motion.div
            style={prefersReduced ? undefined : { y: carParallaxY }}
            className="group relative rounded-xl overflow-hidden border border-white/[0.12] bg-[#191C20] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
          >
            <motion.div
              style={prefersReduced ? undefined : { scale: carScale }}
              className="relative aspect-video w-full overflow-hidden"
            >
              <Image
                src="/images/hero_model_y.jpg"
                alt="Tesla Model Y electric SUV in stealth grey, leading Tesla cars in India, parked in a modern dark architectural courtyard at dusk"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                referrerPolicy="no-referrer"
                className="object-cover animate-hero-zoom transition-all duration-700 group-hover:scale-105 group-hover:saturate-[1.18] group-hover:contrast-[1.05]"
              />

              {/* Subtle cinematic bottom scrim */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E12]/65 via-transparent to-[#0B0E12]/15"
              />

              {/* Glowing LED Headlight Effects positioned over the Model Y lights */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[45%] left-[53%] w-[24%] h-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full animate-headlight-left mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(220,242,255,0.68) 0%, rgba(138,206,255,0.34) 36%, transparent 72%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[49%] left-[79%] w-[18%] h-[18%] -translate-x-1/2 -translate-y-1/2 rounded-full animate-headlight-right mix-blend-screen"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(225,244,255,0.58) 0%, rgba(138,206,255,0.26) 38%, transparent 72%)',
                }}
              />

              {/* Crisp horizontal headlight streak flare */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden"
              >
                <div className="animate-beam-sweep absolute top-[46%] left-0 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#C9E6FF]/75 to-transparent blur-[2px]" />
              </div>

              {/* Subtle bottom red perimeter accent on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[#E82127] to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Discreet corner caption */}
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-xs text-white/85 pointer-events-none">
                <span className="font-display font-semibold tracking-wide">
                  Model Y Launch Showcase
                </span>
                <span className="font-mono text-[#8ACEFF] tabular-nums">
                  0–100 km/h · 4.8s
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
