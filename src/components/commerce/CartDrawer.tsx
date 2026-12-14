'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Sparkles, Tag, Trash2, X, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatTRY, FREE_SHIPPING_THRESHOLD } from '@/lib/pricing';
import type { QuoteResponse } from '@/types/store';

export function CartDrawer() {
  const {
    cart,
    couponCode,
    setCouponCode,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const [draftCoupon, setDraftCoupon] = useState<string | null>(null);
  const couponInput = draftCoupon ?? couponCode;
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    let cancelled = false;
    async function fetchQuote() {
      setLoading(true);
      try {
        const res = await fetch('/api/cart/quote', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items: cart.map((i) => ({
              productId: i.productId,
              size: i.size,
              color: i.color,
              quantity: i.quantity,
            })),
            couponCode,
          }),
        });
        if (res.ok && !cancelled) {
          const data: QuoteResponse = await res.json();
          setQuote(data);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchQuote();
    return () => {
      cancelled = true;
    };
  }, [cart, couponCode, isCartOpen]);

  if (!isCartOpen) return null;

  const subtotalFallback = cart.reduce((acc, i) => acc + i.price * i.quantity, 0);
  const totalDisplayed = quote ? quote.total : subtotalFallback;
  const freeShippingRemaining = quote
    ? quote.freeShippingRemaining
    : Math.max(0, FREE_SHIPPING_THRESHOLD - subtotalFallback);
  const progressPct = Math.min(
    100,
    Math.round(
      ((FREE_SHIPPING_THRESHOLD - freeShippingRemaining) / FREE_SHIPPING_THRESHOLD) * 100
    )
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="fixed inset-0 bg-[#141311]/55 backdrop-blur-[2px]"
      />

      {/* Drawer Panel */}
      <aside
        aria-label="Alışveriş Sepeti"
        className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F5F0] text-[#141311] shadow-2xl border-l border-[#E4E0D6]"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E4E0D6] px-6 py-5">
          <div>
            <h2 className="font-serif text-2xl font-medium tracking-wide">
              Alışveriş Sepeti
            </h2>
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#7A756D]">
              {cart.reduce((a, b) => a + b.quantity, 0)} Parça
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Sepeti kapat"
            className="p-2 text-[#4A4741] hover:text-[#141311]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress */}
        <div className="border-b border-[#E4E0D6] bg-[#EFECE4] px-6 py-3">
          <p className="text-xs text-[#4A4741]">
            {freeShippingRemaining === 0 && cart.length > 0 ? (
              <span className="font-medium text-[#2B5B44]">
                Ücretsiz Sigortalı Kargo hakkı kazandınız.
              </span>
            ) : (
              <>
                Ücretsiz kargo için{' '}
                <strong className="font-semibold tabular-nums text-[#141311]">
                  {formatTRY(freeShippingRemaining)}
                </strong>{' '}
                kaldı.
              </>
            )}
          </p>
          <div className="mt-2 h-1 w-full bg-[#DED9CD]">
            <div
              className="h-full bg-[#162133] transition-all duration-500"
              style={{ width: `${cart.length === 0 ? 0 : progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12 space-y-4">
              <p className="font-serif text-2xl text-[#141311]">Sepetiniz şu an boş</p>
              <p className="max-w-xs text-sm text-[#7A756D]">
                Takım elbise ve gömlek kombinlerinizi oluşturarak otomatik %15 Kombin Seti
                indiriminden yararlanabilirsiniz.
              </p>
              <div className="flex gap-3 pt-2">
                <Link
                  href="/koleksiyon"
                  onClick={() => setIsCartOpen(false)}
                  className="bg-[#141311] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[#F7F5F0]"
                >
                  Koleksiyonu Keşfet
                </Link>
                <Link
                  href="/kombinler"
                  onClick={() => setIsCartOpen(false)}
                  className="border border-[#141311] px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-[#141311]"
                >
                  Kombinler
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Kombin Seti Status Banner */}
              {quote && (
                <div
                  className={`border px-4 py-3 text-xs leading-relaxed ${
                    quote.bundleApplied
                      ? 'border-[#2B5B44]/40 bg-[#2B5B44]/10 text-[#1E4231]'
                      : 'border-[#8C6239]/35 bg-[#EFECE4] text-[#4A4741]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                    <span>{quote.bundleMessage}</span>
                  </div>
                </div>
              )}

              <ul className="divide-y divide-[#E4E0D6]">
                {cart.map((item) => (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex gap-4 py-4 first:pt-0"
                  >
                    <Link
                      href={`/urun/${item.slug}`}
                      onClick={() => setIsCartOpen(false)}
                      className="relative h-24 w-18 shrink-0 overflow-hidden bg-[#EFECE4] border border-[#E4E0D6]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="72px"
                        className="object-cover object-top"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex justify-between gap-2">
                        <div>
                          <Link
                            href={`/urun/${item.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            className="text-sm font-medium leading-snug hover:text-[#8C6239]"
                          >
                            {item.name}
                          </Link>
                          <p className="mt-1 text-[11px] text-[#7A756D]">
                            Beden: <strong className="text-[#141311]">{item.size}</strong>
                            {item.drop ? ` · ${item.drop}` : ''} · {item.color}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            removeFromCart(item.productId, item.size, item.color)
                          }
                          aria-label="Ürünü kaldır"
                          className="h-6 w-6 text-[#7A756D] hover:text-[#9E342B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#D8D3C7] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                item.quantity - 1
                              )
                            }
                            aria-label="Adet azalt"
                            className="px-2 py-1 text-[#4A4741] hover:bg-[#EFECE4]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(
                                item.productId,
                                item.size,
                                item.color,
                                item.quantity + 1
                              )
                            }
                            aria-label="Adet artır"
                            className="px-2 py-1 text-[#4A4741] hover:bg-[#EFECE4]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <p className="text-sm font-semibold tabular-nums">
                          {formatTRY(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        {/* Footer Totals & Coupon */}
        {cart.length > 0 && (
          <div className="border-t border-[#E4E0D6] bg-white px-6 py-5 space-y-4">
            {/* Coupon Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCouponCode(couponInput.trim());
                setDraftCoupon(null);
              }}
              className="space-y-1.5"
            >
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7A756D]" />
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setDraftCoupon(e.target.value)}
                    placeholder="Kupon Kodu (ör. SVR200)"
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] py-2 pl-8 pr-3 text-xs uppercase tracking-wider placeholder:normal-case placeholder:tracking-normal focus:border-[#141311] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="border border-[#141311] px-4 py-2 text-[11px] uppercase tracking-[0.14em] hover:bg-[#141311] hover:text-white transition-colors"
                >
                  Uygula
                </button>
              </div>
              {quote?.couponMessage && (
                <p
                  className={`text-[11px] ${
                    quote.couponValid ? 'text-[#2B5B44]' : 'text-[#9E342B]'
                  }`}
                >
                  {quote.couponMessage}
                </p>
              )}
            </form>

            {/* Totals Breakdown */}
            <div className="space-y-1.5 border-t border-[#E4E0D6] pt-3 text-xs">
              <div className="flex justify-between text-[#4A4741]">
                <span>Ara Toplam</span>
                <span className="tabular-nums">
                  {formatTRY(quote ? quote.subtotal : subtotalFallback)}
                </span>
              </div>
              {quote && quote.bundleDiscount > 0 && (
                <div className="flex justify-between text-[#2B5B44] font-medium">
                  <span>Kombin Seti İndirimi</span>
                  <span className="tabular-nums">-{formatTRY(quote.bundleDiscount)}</span>
                </div>
              )}
              {quote && quote.couponDiscount > 0 && (
                <div className="flex justify-between text-[#2B5B44] font-medium">
                  <span>Kupon ({quote.couponCode})</span>
                  <span className="tabular-nums">-{formatTRY(quote.couponDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#4A4741]">
                <span>Kargo</span>
                <span className="tabular-nums">
                  {quote?.shipping === 0 ? 'Ücretsiz' : formatTRY(quote?.shipping ?? 0)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E4E0D6] pt-2.5 text-sm font-semibold text-[#141311]">
                <span>Genel Toplam</span>
                <span className="tabular-nums">
                  {loading ? 'Hesaplanıyor...' : formatTRY(totalDisplayed)}
                </span>
              </div>
              {quote && (
                <p className="text-[11px] text-[#8C6239] tabular-nums">
                  Bu siparişle <strong>+{formatTRY(quote.frizbiPointsEarned)}</strong>{' '}
                  FrizbiCard Puan kazanacaksınız.
                </p>
              )}
            </div>

            <Link
              href="/odeme"
              onClick={() => setIsCartOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#141311] py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#162133]"
            >
              <span>Güvenli Ödemeye Geç</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
