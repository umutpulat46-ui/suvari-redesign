import { NextRequest, NextResponse } from 'next/server';
import { STORES } from '@/data/stores';
import type { AppointmentConfirmation, AppointmentRequest } from '@/types/store';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<AppointmentRequest>;
    const store = STORES.find((s) => s.id === body.storeId);

    if (!store) {
      return NextResponse.json(
        { error: 'Lütfen geçerli bir Süvari mağazası seçiniz.' },
        { status: 400 }
      );
    }

    const fullName = body.fullName?.trim();
    const phone = body.phone?.trim();
    const date = body.date?.trim();
    const time = body.time?.trim();
    const service = body.service?.trim() || 'Ücretsiz Paça & Kalıp Tadilatı';

    if (!fullName || !phone || !date || !time) {
      return NextResponse.json(
        { error: 'Mağaza, tarih, saat, ad soyad ve telefon alanları zorunludur.' },
        { status: 400 }
      );
    }

    const code = Math.floor(1000 + Math.random() * 9000);
    const confirmation: AppointmentConfirmation = {
      reservationCode: `TRZ-2026-${code}`,
      status: 'ONAYLANDI',
      storeId: store.id,
      storeName: store.name,
      storeAddress: store.address,
      service,
      date,
      time,
      fullName,
    };

    return NextResponse.json(confirmation, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Randevu talebi işlenemedi.' },
      { status: 400 }
    );
  }
}
