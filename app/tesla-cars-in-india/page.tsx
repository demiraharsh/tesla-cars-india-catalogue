import type { Metadata } from 'next';
import HomePage from '../page';
import { SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tesla Cars in India 2026 | Model Y Price, Range & Specs',
  description:
    'Explore Tesla cars in India: Model Y RWD & Model Y L AWD prices, WLTP range, Supercharger speeds, and upcoming Model 3, S, X, Cybertruck, and Roadster.',
  alternates: {
    canonical: '/tesla-cars-in-india',
  },
  openGraph: {
    type: 'website',
    siteName: 'Tesla India Catalogue',
    url: `${SITE_URL}/tesla-cars-in-india`,
    title: 'Tesla Cars in India 2026 | Model Y Price, Range & Specs',
    description:
      'Explore Tesla cars in India: Model Y RWD & Model Y L AWD prices, WLTP range, Supercharger speeds, and upcoming Model 3, S, X, Cybertruck, and Roadster.',
    images: [
      {
        url: '/images/hero_model_y.jpg',
        width: 1200,
        height: 675,
        alt: 'Tesla Model Y flagship SUV for Tesla cars in India',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tesla Cars in India 2026 | Model Y Price, Range & Specs',
    description:
      'Compare Tesla cars in India including Model Y RWD, Model Y L AWD, range, Supercharging, and upcoming global models.',
    images: ['/images/hero_model_y.jpg'],
  },
};

export default function TeslaCarsInIndiaPage() {
  return <HomePage />;
}
