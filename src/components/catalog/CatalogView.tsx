'use client';

import React, { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal, X } from 'lucide-react';
import type { Product } from '@/types/store';
import { ProductCard } from '@/components/commerce/ProductCard';
import { useStore } from '@/context/StoreContext';

const CATEGORIES = [
  { slug: 'tumu', label: 'Tüm Koleksiyon' },
  { slug: 'takim-elbise', label: 'Takım Elbise' },
  { slug: 'smokin-damatlik', label: 'Smokin & Damatlık' },
  { slug: 'gomlek', label: 'Gömlek' },
  { slug: 'ceket', label: 'Ceket & Blazer' },
  { slug: 'pantolon', label: 'Pantolon & Triko' },
  { slug: 'dis-giyim', label: 'Dış Giyim' },
  { slug: 'ayakkabi-aksesuar', label: 'Ayakkabı & Aksesuar' },
];

const FITS = ['Slim Fit', 'Regular Fit', 'Tailored Fit', 'Kruvaze'];
const SIZES = ['46', '48', '50', '52', '54', '56', 'S', 'M', 'L', 'XL', '41', '42', '43'];

export function CatalogView({ allProducts }: { allProducts: Product[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { wishlist, openSizeAdvisor } = useStore();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const kategori = searchParams.get('kategori') || 'tumu';
  const kalip = searchParams.get('kalip') || '';
  const beden = searchParams.get('beden') || '';
  const renk = searchParams.get('renk') || '';
  const siralama = searchParams.get('siralama') || 'featured';
  const q = searchParams.get('q') || '';
  const favoriler = searchParams.get('favoriler') === '1';

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (!value || value === 'tumu') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    const qs = params.toString();
    router.push(qs ? `/koleksiyon?${qs}` : '/koleksiyon', { scroll: false });
  };

  const clearAllFilters = () => {
    router.push('/koleksiyon', { scroll: false });
  };

  const availableColors = useMemo(() => {
    return Array.from(new Set(allProducts.flatMap((p) => p.colors.map((c) => c.name))));
  }, [allProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...allProducts];

    if (favoriler) {
      list = list.filter((p) => wishlist.includes(p.id));
    }
    if (kategori && kategori !== 'tumu') {
      list = list.filter((p) => p.category === kategori);
    }
    if (kalip) {
      list = list.filter((p) => p.fit.toLowerCase() === kalip.toLowerCase());
    }
    if (beden) {
      list = list.filter((p) =>
        p.sizes.some((s) => s.label.toLowerCase() === beden.toLowerCase() && s.stock > 0)
      );
    }
    if (renk) {
      list = list.filter((p) =>
        p.colors.some((c) => c.name.toLowerCase() === renk.toLowerCase())
      );
    }
    if (q) {
      const needle = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(needle) ||
          p.subtitle.toLowerCase().includes(needle) ||
          p.fabric.toLowerCase().includes(needle) ||
          p.categoryLabel.toLowerCase().includes(needle)
      );
    }

    if (siralama === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (siralama === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (siralama === 'newest') {
      list.sort((a, b) => (b.badge === 'YENİ' ? 1 : 0) - (a.badge === 'YENİ' ? 1 : 0));
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [allProducts, favoriler, kategori, kalip, beden, renk, q, siralama, wishlist]);

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.slug === kategori)?.label || 'Tüm Koleksiyon';

  const hasActiveFilters = Boolean(
    (kategori && kategori !== 'tumu') || kalip || beden || renk || q || favoriler
  );

  const FilterControls = (
    <div className="space-y-7">
      {/* Category Facet */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#7A756D]">Kategori</h3>
        <ul className="mt-3 space-y-2 text-sm">
          {CATEGORIES.map((cat) => (
            <li key={cat.slug}>
              <button
                type="button"
                onClick={() => updateParam('kategori', cat.slug)}
                className={`w-full text-left transition-colors ${
                  kategori === cat.slug
                    ? 'font-semibold text-[#141311] underline underline-offset-4'
                    : 'text-[#4A4741] hover:text-[#141311]'
                }`}
              >
                {cat.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Fit Facet */}
      <div className="border-t border-[#E4E0D6] pt-6">
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#7A756D]">
          Kalıp &amp; Drop
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {FITS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => updateParam('kalip', kalip === f ? '' : f)}
              className={`border px-2.5 py-1.5 text-xs transition-colors ${
                kalip === f
                  ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                  : 'border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Size Facet */}
      <div className="border-t border-[#E4E0D6] pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#7A756D]">Beden</h3>
          <button
            type="button"
            onClick={() =>
              openSizeAdvisor((suitSize) => {
                updateParam('beden', suitSize);
              })
            }
            className="text-[11px] underline text-[#8C6239]"
          >
            Bedenimi Bul
          </button>
        </div>
        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => updateParam('beden', beden === s ? '' : s)}
              className={`border py-1.5 text-xs tabular-nums transition-colors ${
                beden === s
                  ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                  : 'border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Color Facet */}
      <div className="border-t border-[#E4E0D6] pt-6">
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#7A756D]">Renk</h3>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {availableColors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => updateParam('renk', renk === c ? '' : c)}
              className={`border px-2.5 py-1 text-xs transition-colors ${
                renk === c
                  ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                  : 'border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8">
      {/* Header */}
      <div className="border-b border-[#E4E0D6] pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
          Süvari Koleksiyon · Fasetli Arama
        </p>
        <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-4xl font-medium sm:text-5xl">
              {favoriler ? 'Favori Parçalarım' : activeCategoryLabel}
            </h1>
            <p className="mt-2 text-sm text-[#4A4741]">
              {q ? `"${q}" araması için ` : ''}
              <strong className="font-semibold text-[#141311] tabular-nums">
                {filteredProducts.length}
              </strong>{' '}
              ürün listeleniyor.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 border border-[#141311] bg-white px-4 py-2.5 text-xs uppercase tracking-[0.14em] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Filtrele</span>
            </button>

            <label className="flex items-center gap-2 text-xs text-[#4A4741]">
              <span className="uppercase tracking-[0.14em] text-[11px]">Sırala:</span>
              <select
                value={siralama}
                onChange={(e) => updateParam('siralama', e.target.value)}
                className="border border-[#D8D3C7] bg-white px-3 py-2 text-xs text-[#141311] focus:border-[#141311] focus:outline-none"
              >
                <option value="featured">Öne Çıkanlar</option>
                <option value="newest">En Yeniler</option>
                <option value="price-asc">Fiyat: Artan</option>
                <option value="price-desc">Fiyat: Azalan</option>
              </select>
            </label>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {kategori !== 'tumu' && (
              <button
                type="button"
                onClick={() => updateParam('kategori', 'tumu')}
                className="inline-flex items-center gap-1.5 border border-[#141311] bg-[#141311] px-3 py-1 text-[11px] text-[#F7F5F0]"
              >
                <span>{activeCategoryLabel}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {kalip && (
              <button
                type="button"
                onClick={() => updateParam('kalip', '')}
                className="inline-flex items-center gap-1.5 border border-[#141311] bg-[#141311] px-3 py-1 text-[11px] text-[#F7F5F0]"
              >
                <span>{kalip}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {beden && (
              <button
                type="button"
                onClick={() => updateParam('beden', '')}
                className="inline-flex items-center gap-1.5 border border-[#141311] bg-[#141311] px-3 py-1 text-[11px] text-[#F7F5F0]"
              >
                <span>Beden: {beden}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {renk && (
              <button
                type="button"
                onClick={() => updateParam('renk', '')}
                className="inline-flex items-center gap-1.5 border border-[#141311] bg-[#141311] px-3 py-1 text-[11px] text-[#F7F5F0]"
              >
                <span>Renk: {renk}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {q && (
              <button
                type="button"
                onClick={() => updateParam('q', '')}
                className="inline-flex items-center gap-1.5 border border-[#141311] bg-[#141311] px-3 py-1 text-[11px] text-[#F7F5F0]"
              >
                <span>Arama: {q}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {favoriler && (
              <button
                type="button"
                onClick={() => updateParam('favoriler', '')}
                className="inline-flex items-center gap-1.5 border border-[#141311] bg-[#141311] px-3 py-1 text-[11px] text-[#F7F5F0]"
              >
                <span>Favorilerim</span>
                <X className="h-3 w-3" />
              </button>
            )}
            <button
              type="button"
              onClick={clearAllFilters}
              className="ml-2 text-xs underline text-[#8C6239] hover:text-[#141311]"
            >
              Tümünü Temizle
            </button>
          </div>
        )}
      </div>

      {/* Main Content Layout */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">{FilterControls}</aside>

        {/* Mobile Collapsible Filters */}
        {mobileFiltersOpen && (
          <div className="border border-[#E4E0D6] bg-white p-5 lg:hidden">
            {FilterControls}
          </div>
        )}

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="border border-[#E4E0D6] bg-white p-12 text-center space-y-4">
              <p className="font-serif text-2xl">
                Seçilen filtrelere uygun ürün bulunamadı
              </p>
              <p className="text-sm text-[#7A756D]">
                Farklı bir beden, renk veya kalıp seçimi deneyebilirsiniz.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="bg-[#141311] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F7F5F0]"
              >
                Filtreleri Sıfırla
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
