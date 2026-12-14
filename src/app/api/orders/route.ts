import { NextRequest, NextResponse } from 'next/server';
import { STORES } from '@/data/stores';
import { calculateQuote } from '@/lib/pricing';
import type { OrderConfirmation, OrderRequest } from '@/types/store';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<OrderRequest>;
    const items = Array.isArray(body.items) ? body.items : [];

    if (items.length === 0) {
      return NextResponse.json(
        { error: 'Sipariş oluşturmak için sepetinizde en az bir ürün olmalıdır.' },
        { status: 400 }
      );
    }

    const fullName = body.customer?.fullName?.trim();
    const email = body.customer?.email?.trim();
    const phone = body.customer?.phone?.trim();
    const deliveryMethod = body.deliveryMethod === 'magaza' ? 'magaza' : 'kargo';

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Ad soyad, e-posta ve telefon alanları zorunludur.' },
        { status: 400 }
      );
    }

    if (deliveryMethod === 'kargo' && (!body.customer?.city?.trim() || !body.customer?.address?.trim())) {
      return NextResponse.json(
        { error: 'Adrese teslimat için il ve açık adres bilgisi gereklidir.' },
        { status: 400 }
      );
    }

    const pickupStore =
      deliveryMethod === 'magaza'
        ? STORES.find((s) => s.id === body.pickupStoreId) ?? STORES[0]
        : undefined;

    const quote = calculateQuote(items, body.couponCode);
    if (quote.itemCount === 0) {
      return NextResponse.json(
        { error: 'Sepetteki ürünler katalogda doğrulanamadı.' },
        { status: 400 }
      );
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const confirmation: OrderConfirmation = {
      orderNumber: `SVR-2026-${randomCode}`,
      status: 'ONAYLANDI',
      createdAt: new Date().toISOString(),
      estimatedDelivery:
        deliveryMethod === 'magaza'
          ? 'Bugün 2 Saat İçinde Mağazadan Teslime Hazır'
          : '1–3 İş Günü (Sigortalı Özel Elbise Kutusu ile)',
      deliveryMethod,
      pickupStoreName: pickupStore?.name,
      customerName: fullName,
      quote,
    };

    return NextResponse.json(confirmation, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Sipariş işlenirken beklenmeyen bir hata oluştu.' },
      { status: 400 }
    );
  }
}
