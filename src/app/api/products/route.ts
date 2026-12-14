import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS } from '@/data/products';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category')?.trim() || '';
  const fit = searchParams.get('fit')?.trim() || '';
  const color = searchParams.get('color')?.trim().toLowerCase() || '';
  const size = searchParams.get('size')?.trim() || '';
  const q = searchParams.get('q')?.trim().toLowerCase() || '';
  const sort = searchParams.get('sort')?.trim() || 'featured';
  const featured = searchParams.get('featured');
  const minPrice = Number(searchParams.get('minPrice') || 0);
  const maxPrice = Number(searchParams.get('maxPrice') || 0);

  let filtered = [...PRODUCTS];

  if (category && category !== 'tumu') {
    filtered = filtered.filter((p) => p.category === category);
  }
  if (fit) {
    filtered = filtered.filter((p) => p.fit.toLowerCase() === fit.toLowerCase());
  }
  if (color) {
    filtered = filtered.filter((p) =>
      p.colors.some((c) => c.name.toLowerCase().includes(color))
    );
  }
  if (size) {
    filtered = filtered.filter((p) =>
      p.sizes.some((s) => s.label.toLowerCase() === size.toLowerCase() && s.stock > 0)
    );
  }
  if (minPrice > 0) {
    filtered = filtered.filter((p) => p.price >= minPrice);
  }
  if (maxPrice > 0) {
    filtered = filtered.filter((p) => p.price <= maxPrice);
  }
  if (featured === 'true') {
    filtered = filtered.filter((p) => p.featured);
  }
  if (q) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fit.toLowerCase().includes(q)
    );
  }

  if (sort === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sort === 'newest') {
    filtered.sort((a, b) => (b.badge === 'YENİ' ? 1 : 0) - (a.badge === 'YENİ' ? 1 : 0));
  } else {
    filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  const fits = Array.from(new Set(PRODUCTS.map((p) => p.fit)));
  const colors = Array.from(
    new Set(PRODUCTS.flatMap((p) => p.colors.map((c) => c.name)))
  );
  const sizes = Array.from(
    new Set(PRODUCTS.flatMap((p) => p.sizes.map((s) => s.label)))
  );

  return NextResponse.json({
    products: filtered,
    total: filtered.length,
    facets: {
      fits,
      colors,
      sizes,
    },
  });
}
