'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Sparkles } from 'lucide-react';
import type { LookbookOutfit, Product } from '@/types/store';
import { formatTRY } from '@/lib/pricing';
import { useStore } from '@/context/StoreContext';

interface ResolvedLook {
  outfit: LookbookOutfit;
  pieces: { role: string; product: Product }[];
}

export function KombinStudioClient({ looks }: { looks: ResolvedLook[] }) {
  const { addToCart, setIsCartOpen } = useStore();

  // Track chosen size per look+productId
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const look of looks) {
      for (const piece of look.pieces) {
        const defaultSize =
          piece.product.sizes.find((s) => s.stock > 0)?.label || 'Tek Ebat';
        init[`${look.outfit.id}:${piece.product.id}`] = defaultSize;
      }
    }
    return init;
  });

  const handleAddLookToCart = (look: ResolvedLook) => {
    for (const piece of look.pieces) {
      const key = `${look.outfit.id}:${piece.product.id}`;
      const size = selectedSizes[key] || piece.product.sizes[0]?.label || 'Tek Ebat';
      addToCart({
        product: piece.product,
        size,
        openDrawer: false,
      });
    }
    setIsCartOpen(true);
  };

  return (
    <div className="space-y-16">
      {looks.map(({ outfit, pieces }, index) => {
        const rawTotal = pieces.reduce((acc, p) => acc + p.product.price, 0);
        const suitShirtBase = pieces
          .filter(
            (p) =>
              p.product.category === 'takim-elbise' ||
              p.product.category === 'smokin-damatlik' ||
              p.product.category === 'gomlek'
          )
          .reduce((acc, p) => acc + p.product.price, 0);
        const hasSuitAndShirt =
          pieces.some(
            (p) =>
              p.product.category === 'takim-elbise' ||
              p.product.category === 'smokin-damatlik'
          ) && pieces.some((p) => p.product.category === 'gomlek');
        const hasAccessory = pieces.some(
          (p) => p.product.category === 'ayakkabi-aksesuar'
        );

        const estimatedBundleSavings = hasSuitAndShirt
          ? Math.round(suitShirtBase * 0.15) + (hasAccessory ? 450 : 0)
          : Math.round(rawTotal * (outfit.bundleDiscountPercent / 100));
        const bundlePrice = Math.max(0, rawTotal - estimatedBundleSavings);

        return (
          <section
            key={outfit.id}
            id={outfit.slug}
            className="grid grid-cols-1 border border-[#E4E0D6] bg-white lg:grid-cols-12"
          >
            {/* Look Visual */}
            <div
              className={`relative min-h-[420px] bg-[#EFECE4] lg:col-span-5 ${
                index % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <Image
                src={outfit.heroImage}
                alt={outfit.title}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
              <div className="absolute left-4 top-4 bg-[#141311]/90 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F7F5F0]">
                {outfit.occasion}
              </div>
            </div>

            {/* Interactive Outfit Configurator */}
            <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239]">
                  Kombin {String(index + 1).padStart(2, '0')} · {pieces.length} Parça Set
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-medium sm:text-4xl">
                  {outfit.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A4741]">
                  {outfit.description}
                </p>

                {/* Pieces List with Per-Item Size Select */}
                <div className="mt-7 divide-y divide-[#E4E0D6] border-y border-[#E4E0D6]">
                  {pieces.map(({ role, product }) => {
                    const key = `${outfit.id}:${product.id}`;
                    const currentSize = selectedSizes[key];
                    return (
                      <div
                        key={product.id}
                        className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="flex items-center gap-3.5">
                          <Link
                            href={`/urun/${product.slug}`}
                            className="relative h-16 w-12 shrink-0 overflow-hidden border border-[#E4E0D6] bg-[#EFECE4]"
                          >
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              sizes="48px"
                              className="object-cover object-top"
                            />
                          </Link>
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A756D]">
                              {role}
                            </p>
                            <Link
                              href={`/urun/${product.slug}`}
                              className="text-sm font-medium text-[#141311] hover:text-[#8C6239]"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs font-semibold tabular-nums text-[#4A4741]">
                              {formatTRY(product.price)}
                            </p>
                          </div>
                        </div>

                        <label className="flex items-center gap-2 text-xs">
                          <span className="text-[#7A756D]">Beden:</span>
                          <select
                            value={currentSize}
                            onChange={(e) =>
                              setSelectedSizes((prev) => ({
                                ...prev,
                                [key]: e.target.value,
                              }))
                            }
                            className="border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-1.5 text-xs font-medium text-[#141311] focus:border-[#141311] focus:outline-none"
                          >
                            {product.sizes
                              .filter((s) => s.stock > 0)
                              .map((s) => (
                                <option key={s.label} value={s.label}>
                                  {s.label}
                                </option>
                              ))}
                          </select>
                        </label>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Pricing Summary + 1-Click Add All */}
              <div className="mt-6 flex flex-col gap-4 bg-[#F7F5F0] p-5 border border-[#E4E0D6] sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#2B5B44] font-medium">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      Kombin Seti Avantajı: -{formatTRY(estimatedBundleSavings)} Tasarruf
                    </span>
                  </div>
                  <div className="mt-1 flex items-baseline gap-2.5 tabular-nums">
                    <span className="text-2xl font-semibold text-[#141311]">
                      {formatTRY(bundlePrice)}
                    </span>
                    <span className="text-sm text-[#7A756D] line-through">
                      {formatTRY(rawTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddLookToCart({ outfit, pieces })}
                  className="inline-flex items-center justify-center gap-2 bg-[#141311] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F5F0] hover:bg-[#162133] transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Tüm Kombini Sepete Ekle</span>
                </button>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
