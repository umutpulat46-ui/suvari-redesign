import { NextRequest, NextResponse } from 'next/server';
import { calculateQuote, type QuoteLineInput } from '@/lib/pricing';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const items: QuoteLineInput[] = Array.isArray(body?.items) ? body.items : [];
    const couponCode = typeof body?.couponCode === 'string' ? body.couponCode : null;

    const quote = calculateQuote(items, couponCode);
    return NextResponse.json(quote, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: 'Sepet hesaplaması sırasında geçersiz istek formatı.' },
      { status: 400 }
    );
  }
}
