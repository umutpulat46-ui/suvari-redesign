import { STORES } from '@/data/stores';
import { StoresClient } from '@/components/stores/StoresClient';

export const metadata = {
  title: 'Mağazalar & Terzi Randevusu | SÜVARİ',
  description:
    'Türkiye genelindeki Süvari amiral mağazalarını keşfedin, ücretsiz paça tadilatı ve damatlık özel prova randevusu oluşturun.',
};

export default function MagazalarPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16">
      <div className="max-w-2xl border-b border-[#E4E0D6] pb-8">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
          Omnichannel Deneyim · 180+ Mağaza &amp; 9 Ülke
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
          Amiral Mağazalar &amp; Terzi Randevusu
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#4A4741]">
          Online alışverişi fiziksel terzi ustalığıyla birleştiriyoruz. Size en yakın Süvari
          mağazasını bulun veya damatlık ve tadilat için randevu alın.
        </p>
      </div>

      <div className="mt-8">
        <StoresClient stores={STORES} />
      </div>
    </div>
  );
}
