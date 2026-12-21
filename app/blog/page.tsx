import type { Metadata } from 'next';
import Link from 'next/link';
import { MotionConfig } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { BLOG_ARTICLES } from '@/lib/blog';
import { SITE_URL } from '@/lib/site';
import { ElectricSparks, RevealSection } from '@/components/MotionPrimitives';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';

export const metadata: Metadata = {
  title: 'Tesla India Blog | Guides on Pricing, Range & Charging',
  description:
    'Read in-depth guides on Tesla cars in India: Model Y pricing, RWD vs AWD comparisons, V4 Supercharger charging tips, upcoming Model 3, and highway road trips.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    type: 'website',
    siteName: 'Tesla India Catalogue',
    url: `${SITE_URL}/blog`,
    title: 'Tesla India Blog | Guides on Pricing, Range & Charging',
    description:
      'In-depth guides on Tesla cars in India including Model Y price, Supercharger charging, range comparisons, and upcoming global models.',
    images: [
      {
        url: '/images/hero_model_y.jpg',
        width: 1200,
        height: 675,
        alt: 'Tesla India Blog featuring Model Y guides and EV charging coverage',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tesla India Blog | Guides on Pricing, Range & Charging',
    description:
      'Guides on Tesla cars in India: Model Y price breakdown, home and Supercharger charging, and upcoming EVs.',
    images: ['/images/hero_model_y.jpg'],
  },
};

const blogListJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Tesla India Catalogue Blog',
  description:
    'Guides on Tesla cars in India covering pricing, range, Supercharger charging, and upcoming models.',
  url: `${SITE_URL}/blog`,
  blogPost: BLOG_ARTICLES.map((article) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    url: `${SITE_URL}/blog/${article.slug}`,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    image: `${SITE_URL}${article.image}`,
    description: article.metaDescription,
  })),
};

export default function BlogListingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-[#111418] text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }}
        />
        <ElectricSparks />
        <Navbar />

        <main className="relative z-10 flex-1">
          {/* Header Banner */}
          <section className="relative bg-[#0B0E12] border-b border-[#2E3135] overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-[10%] w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(232,33,39,0.14),transparent_65%)] blur-2xl"
            />
            <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-16 flex flex-col gap-5">
              {/* Breadcrumbs */}
              <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#A9ABB1]">
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="text-white font-medium" aria-current="page">
                  Blog
                </span>
              </nav>

              <h1 className="font-display font-bold text-[clamp(2rem,4vw,3.25rem)] leading-[1.1] tracking-[-0.03em] text-white text-balance">
                Tesla Cars in India Blog &amp; EV Guides
              </h1>
              <p className="text-base md:text-lg text-[#A9ABB1] max-w-2xl leading-relaxed">
                Dedicated, research-driven articles on Model Y pricing, V4 Supercharger
                readiness, home Wall Connector installation, and upcoming global Tesla
                models for India.
              </p>
            </div>
          </section>

          {/* Articles Grid */}
          <section aria-label="All blog articles" className="py-14 md:py-20">
            <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {BLOG_ARTICLES.map((article, idx) => (
                <RevealSection
                  key={article.slug}
                  delay={(idx % 3) * 0.06}
                  className="h-full"
                >
                  <BlogCard article={article} />
                </RevealSection>
              ))}
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
