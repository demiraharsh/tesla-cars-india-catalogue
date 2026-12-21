'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

/* ── Scroll Reveal Section (never hides SEO content in DOM) ── */
interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealSection({
  children,
  className = '',
  delay = 0,
}: RevealSectionProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.01, y: 26, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.62,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Animated Numeric Counter (range, top speed, acceleration, price) ── */
interface AnimatedCounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function AnimatedCounter({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  duration = 1100,
  className = '',
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<number>(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || prefersReduced || hasAnimated.current) return;
    hasAnimated.current = true;

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Fast out exponential settle
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(value * eased);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, value, duration, prefersReduced]);

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString('en-IN');

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* ── Subtle Floating Electric Sparks (pure CSS compositor animations) ── */
const SPARKS = [
  { left: '6%', size: 2, color: 'rgba(232,33,39,0.75)', dur: '17s', delay: '0s', drift: '22px' },
  { left: '14%', size: 2.5, color: 'rgba(138,206,255,0.65)', dur: '21s', delay: '-5s', drift: '-16px' },
  { left: '24%', size: 2, color: 'rgba(232,33,39,0.55)', dur: '19s', delay: '-9s', drift: '28px' },
  { left: '37%', size: 1.5, color: 'rgba(255,255,255,0.45)', dur: '23s', delay: '-3s', drift: '-24px' },
  { left: '49%', size: 2.5, color: 'rgba(138,206,255,0.6)', dur: '18s', delay: '-11s', drift: '14px' },
  { left: '61%', size: 2, color: 'rgba(232,33,39,0.7)', dur: '20s', delay: '-7s', drift: '-20px' },
  { left: '72%', size: 2, color: 'rgba(255,255,255,0.4)', dur: '24s', delay: '-14s', drift: '26px' },
  { left: '83%', size: 2.5, color: 'rgba(138,206,255,0.55)', dur: '16s', delay: '-2s', drift: '-18px' },
  { left: '92%', size: 2, color: 'rgba(232,33,39,0.65)', dur: '22s', delay: '-10s', drift: '-14px' },
  { left: '43%', size: 2, color: 'rgba(232,33,39,0.5)', dur: '25s', delay: '-16s', drift: '19px' },
];

export function ElectricSparks() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {SPARKS.map((spark, idx) => {
        const style: CSSProperties = {
          left: spark.left,
          width: `${spark.size}px`,
          height: `${spark.size}px`,
          backgroundColor: spark.color,
          boxShadow: `0 0 ${spark.size * 4}px ${spark.color}`,
          ['--spark-duration' as string]: spark.dur,
          ['--spark-delay' as string]: spark.delay,
          ['--spark-drift' as string]: spark.drift,
        };
        return (
          <span
            key={idx}
            style={style}
            className={`spark-particle ${idx > 5 ? 'hidden sm:block' : ''}`}
          />
        );
      })}
    </div>
  );
}

/* ── 3D Tilt Card with dynamic red glow glare ── */
interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 8;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -6px, 0)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseEnter = () => {
    if (prefersReduced) return;
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: isHovered
          ? 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 250ms ease, border-color 250ms ease'
          : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1), box-shadow 350ms ease, border-color 350ms ease',
        boxShadow: isHovered
          ? '0 18px 42px -12px rgba(232, 33, 39, 0.32), 0 0 0 1px rgba(232, 33, 39, 0.45)'
          : '0 0 0 0 rgba(232, 33, 39, 0)',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
      className={`relative ${className}`}
    >
      {/* Dynamic cursor-tracking specular red glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity * 0.65,
          background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(232, 33, 39, 0.16), transparent 55%)`,
        }}
      />
      {children}
    </div>
  );
}
