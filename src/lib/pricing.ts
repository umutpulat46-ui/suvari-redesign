import { PRODUCTS } from '@/data/products';
import type { QuoteItemBreakdown, QuoteResponse } from '@/types/store';

export const FREE_SHIPPING_THRESHOLD = 1500;
export const STANDARD_SHIPPING_FEE = 89;

export interface QuoteLineInput {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export function formatTRY(amount: number): string {
  return `₺${new Intl.NumberFormat('tr-TR', {
    maximumFractionDigits: 0,
  }).format(Math.round(amount))}`;
}

/**
 * Computes authoritative cart pricing using the server catalog.
 * Applies Süvari Kombin Seti rules, promotional coupons, shipping, and FrizbiCard points.
 */
export function calculateQuote(
  lines: QuoteLineInput[],
  rawCoupon?: string | null
): QuoteResponse {
  const breakdown: QuoteItemBreakdown[] = [];
  let hasSuitOrTuxedo = false;
  let hasShirt = false;
  let hasTuxedo = false;
  let hasAccessoryOrShoe = false;
  let suitPlusShirtBase = 0;

  for (const line of lines) {
    const product = PRODUCTS.find((p) => p.id === line.productId);
    if (!product) continue;
    const qty = Math.max(1, Math.min(20, Math.floor(line.quantity || 1)));
    const lineTotal = product.price * qty;

    if (product.category === 'takim-elbise' || product.category === 'smokin-damatlik') {
      hasSuitOrTuxedo = true;
      suitPlusShirtBase += lineTotal;
    }
    if (product.category === 'smokin-damatlik') {
      hasTuxedo = true;
    }
    if (product.category === 'gomlek') {
      hasShirt = true;
      suitPlusShirtBase += lineTotal;
    }
    if (product.category === 'ayakkabi-aksesuar') {
      hasAccessoryOrShoe = true;
    }

    breakdown.push({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      size: line.size,
      color: line.color,
      unitPrice: product.price,
      quantity: qty,
      lineTotal,
    });
  }

  const itemCount = breakdown.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = breakdown.reduce((acc, item) => acc + item.lineTotal, 0);

  let bundleDiscount = 0;
  let bundleApplied = false;
  let bundleMessage =
    'Takım Elbise veya Smokin + Gömlek ekleyin, %15 Kombin Seti İndirimi otomatik uygulansın.';

  if (hasSuitOrTuxedo && hasShirt) {
    bundleApplied = true;
    bundleDiscount = Math.round(suitPlusShirtBase * 0.15);
    if (hasAccessoryOrShoe) {
      bundleDiscount += 450;
      bundleMessage =
        'Tam Kombin Seti (%15 Takım+Gömlek + ₺450 Aksesuar/Ayakkabı Avantajı) uygulandı.';
    } else {
      bundleMessage =
        'Süvari Kombin Seti (%15 Takım Elbise + Gömlek İndirimi) otomatik uygulandı. Aksesuar ekleyerek +₺450 daha kazanın.';
    }
  } else if (hasSuitOrTuxedo && !hasShirt) {
    bundleMessage =
      'Sepetinize bir İnovatif Gömlek ekleyerek %15 Kombin Seti İndirimi kazanın.';
  } else if (!hasSuitOrTuxedo && hasShirt) {
    bundleMessage =
      'Sepetinize bir Takım Elbise ekleyerek %15 Kombin Seti İndirimi kazanın.';
  }

  const afterBundle = Math.max(0, subtotal - bundleDiscount);

  const normalizedCoupon = (rawCoupon || '').trim().toUpperCase();
  let couponDiscount = 0;
  let couponValid = false;
  let couponMessage: string | null = null;

  if (normalizedCoupon) {
    if (normalizedCoupon === 'SVR200') {
      if (afterBundle >= 2000) {
        couponDiscount = 200;
        couponValid = true;
        couponMessage = 'SVR200 kuponu uygulandı: ₺200 hoş geldin indirimi.';
      } else {
        couponValid = false;
        couponMessage = 'SVR200 kuponu ₺2.000 ve üzeri sepetlerde geçerlidir.';
      }
    } else if (normalizedCoupon === 'HOSGELDIN10') {
      couponDiscount = Math.round(afterBundle * 0.1);
      couponValid = true;
      couponMessage = 'HOSGELDIN10 kuponu uygulandı: %10 ek indirim.';
    } else if (normalizedCoupon === 'DAMAT15') {
      if (hasTuxedo) {
        couponDiscount = Math.round(afterBundle * 0.15);
        couponValid = true;
        couponMessage = 'DAMAT15 kuponu uygulandı: Smokin & Damatlık özel %15 indirim.';
      } else {
        couponValid = false;
        couponMessage = 'DAMAT15 kuponu sepetinizde Smokin & Damatlık bulunduğunda geçerlidir.';
      }
    } else {
      couponValid = false;
      couponMessage = 'Geçersiz kupon kodu. Örnek: SVR200, HOSGELDIN10, DAMAT15';
    }
  }

  const discountedTotal = Math.max(0, afterBundle - couponDiscount);
  const shipping =
    itemCount === 0 || discountedTotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedTotal);
  const total = discountedTotal + shipping;
  const frizbiPointsEarned = Math.round(total * 0.05);
  const installmentMonthly = Math.round(total / 12);

  return {
    items: breakdown,
    itemCount,
    subtotal,
    bundleDiscount,
    bundleApplied,
    bundleMessage,
    couponCode: normalizedCoupon || null,
    couponDiscount,
    couponValid,
    couponMessage,
    shipping,
    freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
    freeShippingRemaining,
    total,
    frizbiPointsEarned,
    installmentMonthly,
  };
}
