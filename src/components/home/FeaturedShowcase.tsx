'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Product } from '@/types/store';
import { ProductCard } from '@/components/commerce/ProductCard';

const FILTER_TABS = [
  { id: 'tumu', label: 'Tümü' },
  { id: 'takim-elbise', label: 'Takım Elbise' },
  { id: 'smokin-damatlik', label: 'Smokin & Damatlık' },
  { id: 'gomlek', label: 'İnovatif Gömlek' },
  { id: 'ceket', label: 'Blazer & Ceket' },
  { id: 'pantolon', label: 'Smart Casual' },
] as const;

export function FeaturedShowcase({ products }: { products: Product[] }) {
  const [activeTab, setActiveTab] = useState<string>('tumu');

  const visibleProducts = useMemo(() => {
    if (activeTab === 'tumu') {
      return products.filter((p) => p.featured).slice(0, 8);
    }
    return products.filter((p) => p.category === activeTab).slice(0, 8);
  }, [activeTab, products]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8">
      <div className="flex flex-col gap-6 border-b border-[#E4E0D6] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
            Küratörlü Seçki · 2026 Sezonu
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
            Sezonun Öne Çıkanları
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#141311] text-[#F7F5F0]'
                  : 'border border-[#E4E0D6] bg-white text-[#4A4741] hover:border-[#141311] hover:text-[#141311]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Link
          href={activeTab === 'tumu' ? '/koleksiyon' : `/koleksiyon?kategori=${activeTab}`}
          className="inline-flex items-center gap-2 border border-[#141311] px-8 py-3.5 text-xs uppercase tracking-[0.18em] text-[#141311] transition-colors hover:bg-[#141311] hover:text-[#F7F5F0]"
        >
          <span>Tüm Koleksiyonu İncele ({products.length} Parça)</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
