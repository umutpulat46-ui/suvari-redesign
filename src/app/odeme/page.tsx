'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { STORES } from '@/data/stores';
import { formatTRY } from '@/lib/pricing';
import type { OrderConfirmation, QuoteResponse } from '@/types/store';

export default function OdemePage() {
  const { cart, couponCode, setCouponCode, clearCart } = useStore();

  const [deliveryMethod, setDeliveryMethod] = useState<'kargo' | 'magaza'>('kargo');
  const [pickupStoreId, setPickupStoreId] = useState(STORES[0].id);
  const [paymentMethod, setPaymentMethod] = useState<'kart' | 'kapida'>('kart');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('İstanbul');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const [draftCoupon, setDraftCoupon] = useState<string | null>(null);
  const couponInput = draftCoupon ?? couponCode;
  const [quote, setQuote] = useState<QuoteResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function loadQuote() {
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
    }
    loadQuote();
    return () => {
      cancelled = true;
    };
  }, [cart, couponCode]);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: {
            fullName,
            email,
            phone,
            city: deliveryMethod === 'kargo' ? city : 'Mağaza Teslim',
            address:
              deliveryMethod === 'kargo' ? address : 'Mağazadan Teslim Alınacak',
            notes,
          },
          deliveryMethod,
          pickupStoreId: deliveryMethod === 'magaza' ? pickupStoreId : undefined,
          paymentMethod,
          couponCode,
          items: cart.map((i) => ({
            productId: i.productId,
            size: i.size,
            drop: i.drop,
            color: i.color,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Sipariş tamamlanamadı.');
      } else {
        setConfirmation(data);
        clearCart();
      }
    } catch {
      setError('Bağlantı hatası oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8">
        <div className="border border-[#E4E0D6] bg-white p-8 sm:p-12 space-y-6">
          <div className="flex items-center gap-3 text-[#2B5B44]">
            <CheckCircle2 className="h-7 w-7" />
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em]">
                Siparişiniz Alındı · {confirmation.status}
              </p>
              <h1 className="font-serif text-3xl font-medium text-[#141311]">
                Teşekkürler, {confirmation.customerName}
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 border-y border-[#E4E0D6] py-5 text-xs sm:grid-cols-3">
            <div>
              <span className="text-[#7A756D]">Sipariş Numarası</span>
              <p className="mt-1 font-semibold text-[#141311] tabular-nums">
                {confirmation.orderNumber}
              </p>
            </div>
            <div>
              <span className="text-[#7A756D]">Teslimat Türü</span>
              <p className="mt-1 font-medium text-[#141311]">
                {confirmation.deliveryMethod === 'magaza'
                  ? confirmation.pickupStoreName
                  : 'Adrese Sigortalı Kargo'}
              </p>
            </div>
            <div>
              <span className="text-[#7A756D]">Tahmini Teslim</span>
              <p className="mt-1 font-medium text-[#2B5B44]">
                {confirmation.estimatedDelivery}
              </p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#4A4741]">
              <span>Ödenen Tutar</span>
              <span className="font-semibold text-[#141311] tabular-nums">
                {formatTRY(confirmation.quote.total)}
              </span>
            </div>
            <div className="flex justify-between text-xs text-[#8C6239]">
              <span>Kazanılan FrizbiCard Puan</span>
              <span className="font-medium tabular-nums">
                +{formatTRY(confirmation.quote.frizbiPointsEarned)}
              </span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/koleksiyon"
              className="bg-[#141311] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F7F5F0]"
            >
              Alışverişe Devam Et
            </Link>
            <Link
              href="/magazalar"
              className="border border-[#141311] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#141311]"
            >
              Ücretsiz Tadilat Mağazaları
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-8 space-y-5">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
          Süvari Güvenli Ödeme
        </p>
        <h1 className="font-serif text-4xl font-medium">Sepetiniz Şu An Boş</h1>
        <p className="text-sm text-[#4A4741]">
          Koleksiyonumuzdan ürün ekleyerek veya Kombin Stüdyosu’nda hazır setleri seçerek
          devam edebilirsiniz.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <Link
            href="/koleksiyon"
            className="bg-[#141311] px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F5F0]"
          >
            Koleksiyonu Keşfet
          </Link>
          <Link
            href="/kombinler"
            className="border border-[#141311] px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#141311]"
          >
            Kombin Stüdyosu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-14">
      <div className="flex flex-col gap-2 border-b border-[#E4E0D6] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
            256-Bit SSL Koruma · Hızlı Sipariş
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium sm:text-4xl">
            Teslimat &amp; Ödeme
          </h1>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs text-[#2B5B44]">
          <Lock className="h-3.5 w-3.5" />
          <span>Güvenli Ödeme Altyapısı</span>
        </span>
      </div>

      <form
        onSubmit={handleSubmitOrder}
        className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        {/* Left Checkout Form */}
        <div className="space-y-8 lg:col-span-7">
          {/* Delivery Mode */}
          <section className="border border-[#E4E0D6] bg-white p-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em]">
              1. Teslimat Seçeneği
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod('kargo')}
                className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                  deliveryMethod === 'kargo'
                    ? 'border-[#141311] bg-[#F7F5F0]'
                    : 'border-[#D8D3C7] bg-white'
                }`}
              >
                <Truck className="mt-0.5 h-4 w-4 text-[#8C6239]" />
                <div>
                  <p className="text-xs font-semibold">Adrese Sigortalı Kargo</p>
                  <p className="mt-1 text-[11px] text-[#7A756D]">
                    1–3 iş gününde özel elbise kutusu ile teslim
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMethod('magaza')}
                className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                  deliveryMethod === 'magaza'
                    ? 'border-[#141311] bg-[#F7F5F0]'
                    : 'border-[#D8D3C7] bg-white'
                }`}
              >
                <MapPin className="mt-0.5 h-4 w-4 text-[#8C6239]" />
                <div>
                  <p className="text-xs font-semibold">Mağazadan Ücretsiz Teslim Al</p>
                  <p className="mt-1 text-[11px] text-[#7A756D]">
                    2 saat içinde hazır · Ücretsiz anında paça tadilatı
                  </p>
                </div>
              </button>
            </div>

            {deliveryMethod === 'magaza' && (
              <label className="block space-y-1.5 text-xs pt-2">
                <span className="uppercase tracking-[0.14em] text-[#7A756D]">
                  Teslim Alınacak Mağaza
                </span>
                <select
                  value={pickupStoreId}
                  onChange={(e) => setPickupStoreId(e.target.value)}
                  className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs focus:border-[#141311] focus:outline-none"
                >
                  {STORES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.city} — {s.name}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </section>

          {/* Customer Information */}
          <section className="border border-[#E4E0D6] bg-white p-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em]">
              2. İletişim &amp; Adres Bilgileri
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-xs">
                <span className="text-[#7A756D]">Ad Soyad *</span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Kenan Umut Pulat"
                  className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs focus:border-[#141311] focus:outline-none"
                />
              </label>
              <label className="block space-y-1 text-xs">
                <span className="text-[#7A756D]">E-posta *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@posta.com"
                  className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs focus:border-[#141311] focus:outline-none"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block space-y-1 text-xs">
                <span className="text-[#7A756D]">Cep Telefonu *</span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05XX XXX XX XX"
                  className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs focus:border-[#141311] focus:outline-none"
                />
              </label>
              {deliveryMethod === 'kargo' && (
                <label className="block space-y-1 text-xs">
                  <span className="text-[#7A756D]">İl *</span>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2.5 text-xs focus:border-[#141311] focus:outline-none"
                  />
                </label>
              )}
            </div>

            {deliveryMethod === 'kargo' && (
              <label className="block space-y-1 text-xs">
                <span className="text-[#7A756D]">Açık Teslimat Adresi *</span>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Mahalle, sokak, bina ve daire numarası..."
                  className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2 text-xs focus:border-[#141311] focus:outline-none"
                />
              </label>
            )}

            <label className="block space-y-1 text-xs">
              <span className="text-[#7A756D]">Sipariş / Paça Boyu Notu (Opsiyonel)</span>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Örn. Paça boyu orijinal kalsın"
                className="w-full border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2 text-xs focus:border-[#141311] focus:outline-none"
              />
            </label>
          </section>

          {/* Payment Option */}
          <section className="border border-[#E4E0D6] bg-white p-6 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em]">
              3. Ödeme Yöntemi
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('kart')}
                className={`flex items-center gap-3 border p-3.5 text-left text-xs ${
                  paymentMethod === 'kart'
                    ? 'border-[#141311] bg-[#F7F5F0] font-medium'
                    : 'border-[#D8D3C7] bg-white'
                }`}
              >
                <CreditCard className="h-4 w-4 text-[#8C6239]" />
                <span>Kredi / Banka Kartı (12 Taksit)</span>
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('kapida')}
                className={`flex items-center gap-3 border p-3.5 text-left text-xs ${
                  paymentMethod === 'kapida'
                    ? 'border-[#141311] bg-[#F7F5F0] font-medium'
                    : 'border-[#D8D3C7] bg-white'
                }`}
              >
                <ShieldCheck className="h-4 w-4 text-[#8C6239]" />
                <span>Kapıda Ödeme / Mağazada Ödeme</span>
              </button>
            </div>
            {paymentMethod === 'kart' && (
              <p className="border border-[#E4E0D6] bg-[#EFECE4] px-3.5 py-2.5 text-[11px] text-[#4A4741]">
                Bu tasarım prototipinde kart tahsilatı yapılmaz; siparişiniz doğrudan demo
                onay servisine (<code>POST /api/orders</code>) kaydedilir.
              </p>
            )}
          </section>
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-28 border border-[#E4E0D6] bg-white p-6 space-y-5">
            <h2 className="font-serif text-2xl font-medium">Sipariş Özeti</h2>

            <ul className="divide-y divide-[#E4E0D6] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-3 py-3 first:pt-0"
                >
                  <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-[#EFECE4] border border-[#E4E0D6]">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="48px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 text-xs">
                    <p className="font-medium text-[#141311]">{item.name}</p>
                    <p className="text-[11px] text-[#7A756D]">
                      {item.size} · {item.color} · {item.quantity} Adet
                    </p>
                  </div>
                  <p className="text-xs font-semibold tabular-nums">
                    {formatTRY(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            {/* Coupon */}
            <div className="flex gap-2 border-t border-[#E4E0D6] pt-4">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setDraftCoupon(e.target.value)}
                placeholder="Kupon (SVR200)"
                className="flex-1 border border-[#D8D3C7] bg-[#F7F5F0] px-3 py-2 text-xs uppercase focus:border-[#141311] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  setCouponCode(couponInput.trim());
                  setDraftCoupon(null);
                }}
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

            {quote && (
              <div className="space-y-2 border-t border-[#E4E0D6] pt-4 text-xs">
                {quote.bundleApplied && (
                  <div className="mb-2 flex items-center gap-2 bg-[#2B5B44]/10 p-2.5 text-[11px] text-[#1E4231]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#2B5B44]" />
                    <span>{quote.bundleMessage}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#4A4741]">
                  <span>Ara Toplam</span>
                  <span className="tabular-nums">{formatTRY(quote.subtotal)}</span>
                </div>
                {quote.bundleDiscount > 0 && (
                  <div className="flex justify-between text-[#2B5B44] font-medium">
                    <span>Kombin Seti İndirimi</span>
                    <span className="tabular-nums">-{formatTRY(quote.bundleDiscount)}</span>
                  </div>
                )}
                {quote.couponDiscount > 0 && (
                  <div className="flex justify-between text-[#2B5B44] font-medium">
                    <span>Kupon ({quote.couponCode})</span>
                    <span className="tabular-nums">-{formatTRY(quote.couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#4A4741]">
                  <span>Kargo</span>
                  <span className="tabular-nums">
                    {quote.shipping === 0 ? 'Ücretsiz' : formatTRY(quote.shipping)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#E4E0D6] pt-3 text-base font-semibold">
                  <span>Genel Toplam</span>
                  <span className="tabular-nums">{formatTRY(quote.total)}</span>
                </div>
                <p className="text-[11px] text-[#8C6239] tabular-nums">
                  12 x {formatTRY(quote.installmentMonthly)} taksit · +
                  {formatTRY(quote.frizbiPointsEarned)} FrizbiCard Puan
                </p>
              </div>
            )}

            {error && <p className="text-xs text-[#9E342B]">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#141311] py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0] hover:bg-[#162133] transition-colors disabled:opacity-60"
            >
              {submitting ? 'Sipariş Onaylanıyor...' : 'Siparişi Tamamla'}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
