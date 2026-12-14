import { LOOKBOOKS } from '@/data/lookbooks';
import { PRODUCTS } from '@/data/products';
import { KombinStudioClient } from '@/components/lookbook/KombinStudioClient';

export const metadata = {
  title: 'Kombin Stüdyosu (%15 Set Avantajı) | SÜVARİ',
  description:
    'Yönetici, damatlık ve smart casual kombinlerini tek ekranda kendi bedenlerinizle oluşturup %15 Kombin Seti indirimiyle sepete ekleyin.',
};

export default function KombinlerPage() {
  const resolvedLooks = LOOKBOOKS.map((outfit) => ({
    outfit,
    pieces: outfit.items
      .map((itemRef) => {
        const product = PRODUCTS.find((p) => p.slug === itemRef.slug);
        return product ? { role: itemRef.role, product } : null;
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x)),
  }));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16">
      <div className="max-w-2xl border-b border-[#E4E0D6] pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
          Süvari Stil Stüdyosu · Hazır Setler
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
          Tek Tıkla Eksiksiz Kombin
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4741]">
          Süvari’nin imza takım elbise + gömlek + aksesuar kampanyasını uçtan uca dijital
          kombin stüdyosuna taşıdık. Her parça için bedeninizi seçip tüm kombini tek tıkla
          sepete aktarabilirsiniz.
        </p>
      </div>

      <div className="mt-10">
        <KombinStudioClient looks={resolvedLooks} />
      </div>
    </div>
  );
}
