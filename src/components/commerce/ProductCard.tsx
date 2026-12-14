'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Plus } from 'lucide-react';
import type { Product } from '@/types/store';
import { formatTRY } from '@/lib/pricing';
import { useStore } from '@/context/StoreContext';

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || 'Standart'
  );
  const wished = isInWishlist(product.id);
  const availableSizes = product.sizes.filter((s) => s.stock > 0).slice(0, 6);

  const discountRate =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
      : 0;

  return (
    <article className="group flex flex-col">
      {/* Editorial 3:4 Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFECE4] border border-[#E4E0D6]">
        <Link href={`/urun/${product.slug}`} className="block h-full w-full">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Minimal Badge */}
        {(product.badge || discountRate > 0) && (
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1">
            {product.badge && (
              <span
                className={`px-2 py-1 text-[10px] font-medium uppercase tracking-[0.16em] ${
                  product.badge === 'SEZON İNDİRİMİ'
                    ? 'bg-[#9E342B] text-white'
                    : product.badge === 'İNOVATİF'
                    ? 'bg-[#162133] text-[#F7F5F0]'
                    : 'bg-[#F7F5F0]/95 text-[#141311]'
                }`}
              >
                {product.badge}
              </span>
            )}
            {discountRate > 0 && (
              <span className="w-fit bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-[#9E342B] tabular-nums">
                -%{discountRate}
              </span>
            )}
          </div>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wished ? 'Favorilerden çıkar' : 'Favorilere ekle'}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#F7F5F0]/90 text-[#141311] backdrop-blur-sm transition-colors hover:bg-[#141311] hover:text-white"
        >
          <Heart
            className="h-4 w-4"
            strokeWidth={1.6}
            fill={wished ? 'currentColor' : 'none'}
          />
        </button>

        {/* 1-Click Quick-Size Hover Bar (UX Upgrade: 4 clicks -> 1 click) */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#F7F5F0]/95 backdrop-blur-md border-t border-[#E4E0D6] p-2.5 transition-transform duration-300 group-hover:translate-y-0">
          <div className="mb-1.5 flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#7A756D]">
            <span>Hızlı Beden Ekle</span>
            <span className="inline-flex items-center gap-0.5 text-[#141311]">
              <Plus className="h-3 w-3" /> Sepet
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {availableSizes.map((s) => (
              <button
                key={s.label}
                type="button"
                onClick={() =>
                  addToCart({
                    product,
                    size: s.label,
                    color: selectedColor,
                    openDrawer: false,
                  })
                }
                className="min-w-[34px] flex-1 border border-[#D8D3C7] bg-white px-1.5 py-1.5 text-[11px] font-medium text-[#141311] transition-colors hover:border-[#141311] hover:bg-[#141311] hover:text-white tabular-nums"
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between space-y-2">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A756D]">
              {product.fit}
              {product.drops?.[0] ? ` · ${product.drops[0]}` : ''}
            </span>
            {/* Color Swatches */}
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Renk: ${c.name}`}
                  className={`h-3 w-3 rounded-full border transition-transform ${
                    selectedColor === c.name
                      ? 'scale-110 border-[#141311] ring-1 ring-[#141311] ring-offset-1'
                      : 'border-[#CFC9BC]'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <Link href={`/urun/${product.slug}`} className="mt-1 block">
            <h3 className="text-sm font-medium leading-snug text-[#141311] group-hover:text-[#8C6239] transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="flex items-baseline gap-2.5 pt-0.5 tabular-nums">
          <span className="text-sm font-semibold text-[#141311]">
            {formatTRY(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-[#7A756D] line-through">
              {formatTRY(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
