import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/data/products';
import { STORES } from '@/data/stores';

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return NextResponse.json(
      { error: 'Ürün bulunamadı.', slug },
      { status: 404 }
    );
  }

  const pairedProducts = product.pairedWith
    .map((pairedSlug) => PRODUCTS.find((p) => p.slug === pairedSlug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const storeAvailability = STORES.slice(0, 5).map((store, idx) => ({
    storeId: store.id,
    storeName: store.name,
    city: store.city,
    district: store.district,
    stockStatus: idx % 3 === 2 ? 'Sınırlı Stok (Son 2)' : 'Stokta Mevcut',
    availableSizes: product.sizes.filter((s) => s.stock > 0).map((s) => s.label),
  }));

  return NextResponse.json({
    product,
    pairedProducts,
    storeAvailability,
  });
}
