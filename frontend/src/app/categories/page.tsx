import type { Metadata } from 'next';
import CategoriesClient from './CategoriesClient';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.atlantisfmcg.com').replace(/\/+$/, '');

export const metadata: Metadata = {
    title: 'B2B Wholesale Products | Bulk FMCG, Beverages, Electronics & More | Atlantis Distribution',
    description: 'Browse thousands of wholesale products sold by Atlantis Distribution. FMCG, beverages, snacks, personal care, electronics, packaging, and industrial goods. Bulk pricing with supplier-confirmed orders.',
    alternates: { canonical: `${SITE_URL}/categories` },
    openGraph: {
        type: 'website',
        title: 'B2B Wholesale Products | Bulk FMCG & More | Atlantis Distribution',
        description: 'Buy bulk products direct from Atlantis Distribution across Europe and the Gulf. Supplier-confirmed orders.',
        url: `${SITE_URL}/categories`,
    },
    twitter: {
        card: 'summary_large_image',
        title: 'B2B Wholesale Products | Atlantis Distribution',
        description: 'Sold by Atlantis Distribution. Supplier-confirmed. Bulk pricing.',
    },
};

export default function CategoriesPage() {
    return <CategoriesClient />;
}
