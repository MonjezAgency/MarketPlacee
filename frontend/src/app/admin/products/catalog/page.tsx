'use client';

import ProductsWorkspace from '@/components/admin/ProductsWorkspace';

/** Products → Atlantis Distribution Catalog: products Atlantis Distribution lists itself (owned by staff accounts). */
export default function AtlantisCatalogPage() {
    return <ProductsWorkspace scope="catalog" />;
}
