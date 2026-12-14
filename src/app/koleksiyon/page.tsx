import React, { Suspense } from 'react';
import { PRODUCTS } from '@/data/products';
import { CatalogView } from '@/components/catalog/CatalogView';

export const metadata = {
  title: 'Koleksiyon | SÜVARİ Online Mağaza',
  description:
    'Takım elbise, smokin, inovatif gömlek, ceket ve smart casual erkek giyim koleksiyonunu kalıp, beden ve renk filtreleriyle keşfedin.',
};

export default function KoleksiyonPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 text-xs uppercase tracking-[0.18em] text-[#7A756D]">
          Koleksiyon yükleniyor...
        </div>
      }
    >
      <CatalogView allProducts={PRODUCTS} />
    </Suspense>
  );
}
