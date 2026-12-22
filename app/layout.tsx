import type { Metadata } from 'next';
import { Outfit, DM_Sans, JetBrains_Mono } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import { FAQ_ITEMS, TESLA_MODELS } from '@/lib/models';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Tesla Cars in India 2026 | Model Y Price, Range & Specs',
  description:
    'Explore Tesla cars in India: Model Y RWD & Model Y L AWD prices, WLTP range, Supercharger speeds, and upcoming Model 3, S, X, Cybertruck, and Roadster.',
  keywords: [
    'Tesla cars in India',
    'Tesla Model Y India price',
    'Model Y Premium RWD',
    'Model Y L Premium AWD',
    'Tesla Model 3 India',
    'Cybertruck India',
    'Tesla Supercharger India',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: 'Tesla India Catalogue',
    url: `${SITE_URL}/`,
    title: 'Tesla Cars in India 2026 | Model Y Price, Range & Specs',
    description:
      'Explore Tesla cars in India: Model Y RWD & Model Y L AWD prices, WLTP range, Supercharger speeds, and upcoming Model 3, S, X, Cybertruck, and Roadster.',
    images: [
      {
        url: '/images/hero_model_y.jpg',
        width: 1200,
        height: 675,
        alt: 'Tesla Model Y flagship electric SUV for Tesla cars in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tesla Cars in India 2026 | Model Y Price, Range & Specs',
    description:
      'Compare Tesla cars in India including Model Y RWD, Model Y L AWD, range, Supercharging, and upcoming global Tesla vehicles.',
    images: ['/images/hero_model_y.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'po3GfWmetmsL4fHmDfx20_kXwyrybpnIqgNNcGM-te4',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      name: 'Tesla Cars in India Catalogue',
      itemListElement: TESLA_MODELS.map((model, index) => ({
        '@type': 'Product',
        position: index + 1,
        name: model.name,
        description: model.description,
        image: `${SITE_URL}${model.image}`,
        brand: { '@type': 'Brand', name: 'Tesla' },
        url: `${SITE_URL}/tesla-cars-in-india#tesla-${model.id}`,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'INR',
          price: String(Math.round(model.priceLakhs * 100000)),
          availability: 'https://schema.org/PreOrder',
          url: `${SITE_URL}/tesla-cars-in-india#tesla-${model.id}`,
        },
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body
        className="min-h-screen bg-[#111418] text-white antialiased overflow-x-hidden"
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
