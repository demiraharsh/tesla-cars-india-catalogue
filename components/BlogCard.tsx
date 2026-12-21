'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { BlogArticle } from '@/lib/blog';
import { TiltCard } from './MotionPrimitives';

interface BlogCardProps {
  article: BlogArticle;
}

export default function BlogCard({ article }: BlogCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <article className="h-full">
      <Link
        href={`/blog/${article.slug}`}
        className="block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E82127]"
      >
        <TiltCard className="group flex flex-col justify-between h-full bg-[#1D2024] rounded-xl border border-[#2E3135] hover:border-[#E82127]/50 overflow-hidden">
          <div className="flex flex-col flex-1">
            {/* Image with zoom and subtle color shift on hover */}
            <div className="relative aspect-video w-full bg-[#0B0E12] overflow-hidden border-b border-[#2E3135]">
              <Image
                src={article.image}
                alt={article.imageAlt}
                fill
                loading="lazy"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                referrerPolicy="no-referrer"
                className="object-cover transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.08] group-hover:saturate-[1.28] group-hover:contrast-[1.06]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-soft-light bg-gradient-to-tr from-[#E82127]/35 via-transparent to-[#8ACEFF]/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E12]/55 via-transparent to-transparent"
              />
            </div>

            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex items-center gap-2 text-xs text-[#A9ABB1]">
                <span className="text-[#8ACEFF] font-medium">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{formattedDate}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="font-display font-semibold text-xl leading-snug text-white group-hover:text-white transition-colors">
                {article.title}
              </h2>

              <p className="text-sm text-[#A9ABB1] leading-relaxed flex-1">
                {article.excerpt}
              </p>
            </div>
          </div>

          <footer className="px-5 py-3.5 bg-[#191C20] border-t border-[#2E3135] flex items-center justify-between gap-3">
            <span className="text-xs text-[#A9ABB1] truncate">{article.author}</span>
            <span className="inline-flex items-center gap-1 text-sm font-medium text-white group-hover:text-[#E82127] transition-colors whitespace-nowrap shrink-0">
              <span>Read Guide</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </footer>
        </TiltCard>
      </Link>
    </article>
  );
}
