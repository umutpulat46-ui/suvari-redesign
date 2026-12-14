'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import type { Product } from '@/types/store';
import { formatTRY } from '@/lib/pricing';

const POPULAR_QUERIES = [
  'Lacivert Takım',
  'Smokin',
  'Dik Duran Yaka',
  'Keten',
  'Camel Blazer',
  'Oxford',
];

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isSearchOpen) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(query.trim())}`,
          { signal: controller.signal }
        );
        if (res.ok) {
          const data = await res.json();
          setResults((data.products || []).slice(0, 6));
        }
      } catch {
        // Ignore abort
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, isSearchOpen]);

  if (!isSearchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        onClick={() => setIsSearchOpen(false)}
        className="fixed inset-0 bg-[#141311]/60 backdrop-blur-[2px]"
      />
      <div className="relative z-10 w-full border-b border-[#E4E0D6] bg-[#F7F5F0] shadow-2xl">
        <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-8 sm:py-8">
          <div className="flex items-center gap-3 border-b border-[#141311] pb-3">
            <Search className="h-5 w-5 text-[#4A4741]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Takım elbise, gömlek, smokin, kumaş veya kalıp ara..."
              className="w-full bg-transparent text-base sm:text-lg text-[#141311] placeholder:text-[#7A756D] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Aramayı kapat"
              className="p-1.5 text-[#4A4741] hover:text-[#141311]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A756D]">
              Popüler Aramalar:
            </span>
            {POPULAR_QUERIES.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip)}
                className="border border-[#D8D3C7] bg-white px-2.5 py-1 text-xs text-[#4A4741] hover:border-[#141311] hover:text-[#141311] transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          <div className="mt-6">
            {loading ? (
              <p className="py-6 text-xs uppercase tracking-[0.16em] text-[#7A756D]">
                Katalog taranıyor...
              </p>
            ) : results.length === 0 ? (
              <p className="py-6 text-sm text-[#7A756D]">
                &ldquo;{query}&rdquo; için eşleşen ürün bulunamadı. Farklı bir anahtar kelime
                deneyin.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    href={`/urun/${product.slug}`}
                    onClick={() => setIsSearchOpen(false)}
                    className="group flex items-center gap-3.5 border border-[#E4E0D6] bg-white p-2.5 hover:border-[#141311] transition-colors"
                  >
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-[#EFECE4]">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A756D]">
                        {product.categoryLabel}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-medium text-[#141311] group-hover:text-[#8C6239]">
                        {product.name}
                      </p>
                      <p className="mt-1 text-xs font-semibold tabular-nums text-[#141311]">
                        {formatTRY(product.price)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="mt-5 flex justify-end">
              <Link
                href={
                  query.trim()
                    ? `/koleksiyon?q=${encodeURIComponent(query.trim())}`
                    : '/koleksiyon'
                }
                onClick={() => setIsSearchOpen(false)}
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#141311] hover:text-[#8C6239]"
              >
                <span>Tüm Katalogda Görüntüle</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
