'use client';

import ImportWizard from '@/components/supplier/import/ImportWizard';

/** Products → Atlantis Distribution Catalog → Import file: the supplier import wizard, destination Atlantis Distribution Catalog. */
export default function AtlantisCatalogImportPage() {
    return <ImportWizard target="catalog" />;
}
