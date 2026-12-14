'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Heart,
  MapPin,
  Plus,
  Ruler,
  Scissors,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { Product } from '@/types/store';
import { formatTRY } from '@/lib/pricing';
import { useStore } from '@/context/StoreContext';

interface StoreAvail {
  storeId: string;
  storeName: string;
  city: string;
  district: string;
  stockStatus: string;
}

export function ProductDetailClient({
  product,
  pairedProducts,
  storeAvailability,
}: {
  product: Product;
  pairedProducts: Product[];
  storeAvailability: StoreAvail[];
}) {
  const { addToCart, toggleWishlist, isInWishlist, openSizeAdvisor, showToast } =
    useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || 'Standart'
  );
  const [selectedDrop, setSelectedDrop] = useState(product.drops?.[0] || '');
  const firstInStock = product.sizes.find((s) => s.stock > 0)?.label || '';
  const [selectedSize, setSelectedSize] = useState(firstInStock);
  const [showStoreStock, setShowStoreStock] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'care' | 'delivery'>(
    'fabric'
  );

  const wished = isInWishlist(product.id);
  const chosenSizeObj = product.sizes.find((s) => s.label === selectedSize);
  const frizbiEarn = Math.round(product.price * 0.05);
  const installment = Math.round(product.price / 12);

  const handleSizeAdvisorFromPdp = () => {
    openSizeAdvisor((suitSize, drop, shirtSize) => {
      const targetSize =
        product.category === 'gomlek' || product.sizes.some((s) => s.label === shirtSize)
          ? shirtSize
          : suitSize;
      const matched = product.sizes.find(
        (s) => s.label === targetSize && s.stock > 0
      );
      if (matched) {
        setSelectedSize(matched.label);
        if (product.drops?.includes(drop)) setSelectedDrop(drop);
        showToast(`Terzi önerisi uygulandı: ${matched.label} (${drop})`);
      } else {
        showToast(`Önerilen ölçü: ${targetSize} (${drop})`);
      }
    });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#7A756D]">
        <Link href="/" className="hover:text-[#141311]">
          Ana Sayfa
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href={`/koleksiyon?kategori=${product.category}`} className="hover:text-[#141311]">
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-[#141311]">{product.name}</span>
      </nav>

      {/* Main 2-Column PDP */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Gallery */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#E4E0D6] bg-[#EFECE4]">
            <Image
              src={product.images[activeImageIdx] || product.images[0]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-top"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 bg-[#141311] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F7F5F0]">
                {product.badge}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  className={`relative aspect-[3/4] overflow-hidden border bg-[#EFECE4] transition-opacity ${
                    activeImageIdx === idx
                      ? 'border-[#141311] opacity-100'
                      : 'border-[#E4E0D6] opacity-65 hover:opacity-100'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} görünüm ${idx + 1}`}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Purchase & Tailoring Panel */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-6">
            <div className="border-b border-[#E4E0D6] pb-6">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#7A756D]">
                <span>
                  {product.categoryLabel} · {product.fit}
                </span>
                <span className="tabular-nums">SKU: {product.sku}</span>
              </div>

              <h1 className="mt-2 font-serif text-3xl font-medium leading-tight sm:text-4xl">
                {product.name}
              </h1>
              <p className="mt-1.5 text-sm text-[#4A4741]">{product.subtitle}</p>

              <div className="mt-5 flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl font-semibold text-[#141311]">
                  {formatTRY(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-base text-[#7A756D] line-through">
                    {formatTRY(product.originalPrice)}
                  </span>
                )}
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-3 text-xs text-[#4A4741]">
                <span className="tabular-nums">
                  Peşin fiyatına 12 x <strong className="text-[#141311]">{formatTRY(installment)}</strong>
                </span>
                <span className="text-[#D8D3C7]">|</span>
                <span className="text-[#8C6239] font-medium tabular-nums">
                  +{formatTRY(frizbiEarn)} FrizbiCard Puan
                </span>
              </div>
            </div>

            {/* Color Selection */}
            <div className="space-y-2.5">
              <div className="flex justify-between text-xs">
                <span className="uppercase tracking-[0.14em] text-[#7A756D]">Renk</span>
                <span className="font-medium text-[#141311]">{selectedColor}</span>
              </div>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                    className={`flex items-center gap-2 border px-3 py-2 text-xs transition-colors ${
                      selectedColor === c.name
                        ? 'border-[#141311] bg-white font-medium'
                        : 'border-[#D8D3C7] bg-[#F7F5F0] text-[#4A4741]'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full border border-[#CFC9BC]"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Drop Selector (For Suits / Tuxedos) */}
            {product.drops && product.drops.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                    Kalıp (Drop)
                  </span>
                  <span className="text-[11px] text-[#7A756D]">
                    Drop 6: Fit · Drop 4: Konfor Bel
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {product.drops.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setSelectedDrop(d)}
                      className={`border py-2.5 text-xs font-medium transition-colors ${
                        selectedDrop === d
                          ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                          : 'border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector + Tailor Advisor Trigger */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                  Beden Seçimi
                </span>
                <button
                  type="button"
                  onClick={handleSizeAdvisorFromPdp}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8C6239] underline underline-offset-4 hover:text-[#141311]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  <span>Bedeninizi bilmiyor musunuz? Terzi Bulucu</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                {product.sizes.map((s) => {
                  const out = s.stock <= 0;
                  const active = selectedSize === s.label;
                  return (
                    <button
                      key={s.label}
                      type="button"
                      disabled={out}
                      onClick={() => setSelectedSize(s.label)}
                      className={`border py-2.5 text-xs font-medium tabular-nums transition-colors ${
                        out
                          ? 'cursor-not-allowed border-[#E4E0D6] bg-[#EFECE4] text-[#A9A297] line-through'
                          : active
                          ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                          : 'border-[#D8D3C7] bg-white text-[#141311] hover:border-[#141311]'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              {chosenSizeObj && chosenSizeObj.stock > 0 && chosenSizeObj.stock <= 3 && (
                <p className="text-[11px] font-medium text-[#9E342B]">
                  Seçilen bedende son {chosenSizeObj.stock} ürün kaldı.
                </p>
              )}
            </div>

            {/* Primary Actions */}
            <div className="flex gap-3 pt-1">
              <button
                type="button"
                disabled={!selectedSize}
                onClick={() =>
                  addToCart({
                    product,
                    size: selectedSize,
                    color: selectedColor,
                    drop: selectedDrop || undefined,
                    openDrawer: true,
                  })
                }
                className="flex-1 bg-[#141311] py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#162133] disabled:opacity-50"
              >
                Sepete Ekle
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Favorilere ekle"
                className={`flex w-14 items-center justify-center border transition-colors ${
                  wished
                    ? 'border-[#141311] bg-[#141311] text-white'
                    : 'border-[#D8D3C7] bg-white text-[#141311] hover:border-[#141311]'
                }`}
              >
                <Heart className="h-4 w-4" fill={wished ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Kombin Seti Reminder */}
            {(product.category === 'takim-elbise' ||
              product.category === 'smokin-damatlik' ||
              product.category === 'gomlek') && (
              <div className="flex items-start gap-2.5 border border-[#8C6239]/35 bg-[#EFECE4] px-4 py-3 text-xs text-[#4A4741]">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                <span>
                  <strong className="text-[#141311]">Kombin Seti Avantajı:</strong> Sepetinize
                  Takım Elbise + Gömlek eklediğinizde <strong>%15 otomatik indirim</strong>{' '}
                  uygulanır.
                </span>
              </div>
            )}

            {/* Store Availability Toggle */}
            <div className="border border-[#E4E0D6] bg-white">
              <button
                type="button"
                onClick={() => setShowStoreStock((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3.5 text-xs font-medium uppercase tracking-[0.14em]"
              >
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#8C6239]" />
                  <span>Mağaza Stok Durumu &amp; Ücretsiz Tadilat</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    showStoreStock ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {showStoreStock && (
                <div className="border-t border-[#E4E0D6] px-4 py-3 space-y-2.5 text-xs">
                  {storeAvailability.map((st) => (
                    <div
                      key={st.storeId}
                      className="flex items-center justify-between border-b border-[#EFECE4] pb-2 last:border-0 last:pb-0"
                    >
                      <div>
                        <p className="font-medium text-[#141311]">{st.storeName}</p>
                        <p className="text-[11px] text-[#7A756D]">
                          {st.district}, {st.city}
                        </p>
                      </div>
                      <span className="text-[11px] font-medium text-[#2B5B44]">
                        {st.stockStatus}
                      </span>
                    </div>
                  ))}
                  <Link
                    href="/magazalar#randevu"
                    className="block pt-1 text-[11px] uppercase tracking-[0.14em] text-[#8C6239] underline"
                  >
                    Mağazada Prova Randevusu Al →
                  </Link>
                </div>
              )}
            </div>

            {/* Product Details Accordions */}
            <div className="divide-y divide-[#E4E0D6] border-y border-[#E4E0D6]">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('fabric')}
                  className="flex w-full items-center justify-between py-4 text-xs font-medium uppercase tracking-[0.16em]"
                >
                  <span>Kumaş, Kalıp &amp; İnovatif Özellikler</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === 'fabric' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'fabric' && (
                  <div className="pb-5 space-y-3 text-sm text-[#4A4741]">
                    <p className="leading-relaxed">{product.description}</p>
                    <p className="text-xs font-medium text-[#141311]">
                      Kumaş: {product.fabric}
                    </p>
                    <ul className="space-y-1.5 text-xs">
                      {product.innovativeFeatures.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C6239]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('care')}
                  className="flex w-full items-center justify-between py-4 text-xs font-medium uppercase tracking-[0.16em]"
                >
                  <span>Bakım &amp; Temizleme Önerisi</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === 'care' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <p className="pb-5 text-xs leading-relaxed text-[#4A4741]">
                    {product.care}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('delivery')}
                  className="flex w-full items-center justify-between py-4 text-xs font-medium uppercase tracking-[0.16em]"
                >
                  <span>Teslimat, 14 Gün İade &amp; Ücretsiz Tadilat</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === 'delivery' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'delivery' && (
                  <div className="pb-5 space-y-2 text-xs leading-relaxed text-[#4A4741]">
                    <p className="flex items-center gap-2">
                      <Scissors className="h-3.5 w-3.5 text-[#8C6239]" />
                      <span>
                        180+ Süvari mağazasında fatura ibrazıyla ücretsiz paça ve bel
                        tadilatı yapılır.
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#8C6239]" />
                      <span>
                        1.500 TL üzeri ücretsiz kargo ve 14 gün koşulsuz iade/değişim
                        garantisi.
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kombini Tamamla Cross-Sell Strip */}
      {pairedProducts.length > 0 && (
        <section className="mt-20 border-t border-[#E4E0D6] pt-14">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239]">
                Stil Danışmanı Önerisi
              </p>
              <h2 className="mt-1 font-serif text-3xl font-medium">Kombini Tamamla</h2>
            </div>
            <Link
              href="/kombinler"
              className="text-xs uppercase tracking-[0.16em] text-[#141311] underline underline-offset-4"
            >
              Kombin Stüdyosu →
            </Link>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {pairedProducts.map((p) => {
              const defaultSize = p.sizes.find((s) => s.stock > 0)?.label || 'Tek Ebat';
              return (
                <div
                  key={p.id}
                  className="flex items-center gap-4 border border-[#E4E0D6] bg-white p-3.5"
                >
                  <Link
                    href={`/urun/${p.slug}`}
                    className="relative h-28 w-22 shrink-0 overflow-hidden bg-[#EFECE4]"
                  >
                    <Image
                      src={p.images[0]}
                      alt={p.name}
                      fill
                      sizes="88px"
                      className="object-cover object-top"
                    />
                  </Link>
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A756D]">
                      {p.categoryLabel}
                    </p>
                    <Link
                      href={`/urun/${p.slug}`}
                      className="block truncate text-sm font-medium text-[#141311] hover:text-[#8C6239]"
                    >
                      {p.name}
                    </Link>
                    <p className="text-sm font-semibold tabular-nums">
                      {formatTRY(p.price)}
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        addToCart({
                          product: p,
                          size: defaultSize,
                          openDrawer: false,
                        })
                      }
                      className="inline-flex items-center gap-1 border border-[#141311] px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] hover:bg-[#141311] hover:text-white transition-colors"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Kombine Ekle ({defaultSize})</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
