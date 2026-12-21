import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MotionConfig } from 'motion/react';
import { ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  BLOG_ARTICLES,
  getArticleBySlug,
  getRelatedArticles,
} from '@/lib/blog';
import { SITE_URL } from '@/lib/site';
import { ElectricSparks, RevealSection } from '@/components/MotionPrimitives';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogShareButtons from '@/components/BlogShareButtons';
import BlogCard from '@/components/BlogCard';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonicalPath = `/blog/${article.slug}`;
  const fullUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      siteName: 'Tesla India Catalogue',
      url: fullUrl,
      title: article.seoTitle,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      images: [
        {
          url: article.image,
          width: 1200,
          height: 675,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seoTitle,
      description: article.metaDescription,
      images: [article.image],
    },
  };
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(article);
  const canonicalUrl = `${SITE_URL}/blog/${article.slug}`;
  const formattedPublished = new Date(article.publishedAt).toLocaleDateString(
    'en-IN',
    { day: 'numeric', month: 'long', year: 'numeric' }
  );

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        image: `${SITE_URL}${article.image}`,
        datePublished: article.publishedAt,
        dateModified: article.updatedAt,
        author: {
          '@type': 'Organization',
          name: article.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Tesla India Catalogue',
          url: SITE_URL,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_URL}/blog`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#111418] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ElectricSparks />
        <Navbar />

        <main className="relative z-10 flex-1">
          <article className="py-10 md:py-16">
            <div className="max-w-4xl mx-auto px-4 md:px-6 flex flex-col gap-8">
              {/* Breadcrumbs */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs text-[#A9ABB1]"
              >
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog
                </Link>
                <ChevronRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="text-white font-medium truncate max-w-[260px] sm:max-w-none" aria-current="page">
                  {article.title}
                </span>
              </nav>

              {/* Article Header */}
              <header className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#A9ABB1]">
                  <span className="text-[#8ACEFF] font-medium">{article.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={article.publishedAt}>{formattedPublished}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.author}</span>
                </div>

                <h1 className="font-display font-bold text-[clamp(1.85rem,3.6vw,3rem)] leading-[1.12] tracking-[-0.025em] text-white text-balance">
                  {article.title}
                </h1>

                <p className="text-base md:text-lg text-[#A9ABB1] leading-relaxed">
                  {article.excerpt}
                </p>
              </header>

              {/* Hero Feature Image */}
              <figure className="relative rounded-xl overflow-hidden border border-[#2E3135] bg-[#0B0E12] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                <div className="relative aspect-video w-full">
                  <Image
                    src={article.image}
                    alt={article.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 896px) 100vw, 896px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-4 py-2.5 bg-[#191C20] border-t border-[#2E3135] text-xs text-[#A9ABB1]">
                  {article.heroCaption}
                </figcaption>
              </figure>

              {/* Key Facts Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-xl bg-[#1D2024] border border-[#2E3135]">
                {article.keyFacts.map((fact) => (
                  <div key={fact.label}>
                    <span className="block text-xs text-[#A9ABB1]">{fact.label}</span>
                    <span className="font-mono font-bold text-base text-[#8ACEFF] tabular-nums">
                      {fact.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Structured Article Prose (H2 / H3) */}
              <div className="flex flex-col gap-9">
                {article.sections.map((section) => (
                  <RevealSection key={section.heading}>
                    <section className="flex flex-col gap-4">
                      <h2 className="font-display font-bold text-2xl md:text-[28px] leading-snug text-white text-balance">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((p, idx) => (
                        <p
                          key={idx}
                          className="text-base text-[#E1E2E8]/90 leading-[1.75]"
                        >
                          {p}
                        </p>
                      ))}
                      {section.subheading && (
                        <h3 className="font-display font-semibold text-lg text-white mt-2">
                          {section.subheading}
                        </h3>
                      )}
                      {section.bullets && (
                        <ul className="flex flex-col gap-2.5 pl-5 list-disc marker:text-[#E82127] text-base text-[#A9ABB1] leading-relaxed">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </section>
                  </RevealSection>
                ))}
              </div>

              {/* Inline Conversion Callout */}
              <div className="p-6 rounded-xl bg-[#191C20] border border-[#2E3135] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display font-semibold text-lg text-white">
                    Compare Tesla Cars in India Side by Side
                  </h2>
                  <p className="text-sm text-[#A9ABB1] mt-0.5">
                    Review WLTP range, 0–100 km/h speed, pricing, and Supercharging specs.
                  </p>
                </div>
                <Link
                  href="/#compare"
                  className="btn-shine inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded bg-[#C00015] hover:bg-[#E82127] text-white text-sm font-medium whitespace-nowrap shrink-0"
                >
                  <span>Compare Models</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Share Buttons */}
              <div className="pt-6 border-t border-[#2E3135]">
                <BlogShareButtons
                  title={article.title}
                  canonicalUrl={canonicalUrl}
                />
              </div>

              {/* Back to Blog Link */}
              <div>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8ACEFF] hover:underline"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to all Tesla India guides</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          {related.length > 0 && (
            <section
              aria-labelledby="related-articles-heading"
              className="py-14 md:py-16 bg-[#191C20]/75 border-t border-[#2E3135]"
            >
              <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col gap-8">
                <h2
                  id="related-articles-heading"
                  className="font-display font-bold text-2xl md:text-3xl tracking-tight text-white"
                >
                  Related Guides
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                  {related.map((rel) => (
                    <BlogCard key={rel.slug} article={rel} />
                  ))}
                </div>
              </div>
            </section>
          )}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
