import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/data/products';
import { STORES } from '@/data/stores';
import { ProductDetailClient } from '@/components/pdp/ProductDetailClient';

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: 'Ürün Bulunamadı | SÜVARİ' };
  return {
    title: `${product.name} | SÜVARİ`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const pairedProducts = product.pairedWith
    .map((s) => PRODUCTS.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const storeAvailability = STORES.slice(0, 5).map((st, idx) => ({
    storeId: st.id,
    storeName: st.name,
    city: st.city,
    district: st.district,
    stockStatus: idx % 3 === 2 ? 'Sınırlı Stok (Son 2)' : 'Stokta Mevcut',
  }));

  return (
    <ProductDetailClient
      product={product}
      pairedProducts={pairedProducts}
      storeAvailability={storeAvailability}
    />
  );
}
