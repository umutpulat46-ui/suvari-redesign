import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#E4E0D6] bg-[#141311] text-[#E4E0D6]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-3xl tracking-[0.28em] text-[#F7F5F0]">
                SÜVARİ
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-[#8C6239]">
                1967&apos;den Beri Modern Erkek Terziliği
              </p>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#A9A297]">
              Türkiye genelinde 180&apos;den fazla mağaza ve 9 ülkede 500&apos;e yakın
              satış noktasıyla ulaşılabilir lüks ve inovatif erkek giyimi sunuyoruz.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-[11px] uppercase tracking-[0.16em] text-[#C7B8A1]">
              <span className="border border-[#2D2A26] px-2.5 py-1">FrizbiCard %5 Puan</span>
              <span className="border border-[#2D2A26] px-2.5 py-1">Ücretsiz Tadilat</span>
              <span className="border border-[#2D2A26] px-2.5 py-1">14 Gün İade</span>
            </div>
          </div>

          {/* Collections */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#F7F5F0]">
              Koleksiyonlar
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A9A297]">
              <li>
                <Link href="/koleksiyon?kategori=takim-elbise" className="hover:text-white transition-colors">
                  Takım Elbise
                </Link>
              </li>
              <li>
                <Link href="/koleksiyon?kategori=smokin-damatlik" className="hover:text-white transition-colors">
                  Smokin & Damatlık
                </Link>
              </li>
              <li>
                <Link href="/koleksiyon?kategori=gomlek" className="hover:text-white transition-colors">
                  İnovatif Gömlek
                </Link>
              </li>
              <li>
                <Link href="/koleksiyon?kategori=ceket" className="hover:text-white transition-colors">
                  Blazer & Tek Ceket
                </Link>
              </li>
              <li>
                <Link href="/koleksiyon?kategori=pantolon" className="hover:text-white transition-colors">
                  Smart Casual
                </Link>
              </li>
              <li>
                <Link href="/koleksiyon?kategori=ayakkabi-aksesuar" className="hover:text-white transition-colors">
                  Ayakkabı & Aksesuar
                </Link>
              </li>
            </ul>
          </div>

          {/* Experience */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#F7F5F0]">
              Deneyim & Hizmetler
            </h3>
            <ul className="space-y-2.5 text-sm text-[#A9A297]">
              <li>
                <Link href="/kombinler" className="hover:text-white transition-colors">
                  Kombin Stüdyosu (%15 Set Avantajı)
                </Link>
              </li>
              <li>
                <Link href="/magazalar" className="hover:text-white transition-colors">
                  Mağazalar & Terzi Randevusu
                </Link>
              </li>
              <li>
                <Link href="/odeme" className="hover:text-white transition-colors">
                  Sipariş & Sepet Özeti
                </Link>
              </li>
              <li>
                <Link
                  href="/ux-analiz"
                  className="inline-flex items-center gap-1 text-[#C7B8A1] hover:text-white transition-colors"
                >
                  <span>UX Vaka Analizi (Tasarım Raporu)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Support & Flagship */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-[11px] uppercase tracking-[0.2em] text-[#F7F5F0]">
              Müşteri İletişimi
            </h3>
            <div className="space-y-2 text-sm text-[#A9A297]">
              <p>Hafta içi & Cumartesi: 09:00 – 20:00</p>
              <p className="tabular-nums text-[#F7F5F0]">444 67 67 · destek@suvari.com.tr</p>
              <p className="text-xs leading-relaxed text-[#7A756D]">
                Flagship: Zorlu Center AVM Kat: -2, Beşiktaş / İstanbul
              </p>
              <div className="pt-2">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#C7B8A1]">
                  Aktif Kupon Kodları
                </p>
                <p className="mt-1 text-xs text-[#A9A297]">
                  <code className="text-white">SVR200</code> (₺200) ·{' '}
                  <code className="text-white">HOSGELDIN10</code> (%10) ·{' '}
                  <code className="text-white">DAMAT15</code> (%15)
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#2A2824] pt-8 text-xs text-[#7A756D] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 SÜVARİ Erkek Giyim — UX/UI &amp; Full-Stack Yeniden Tasarım Konsepti.
          </p>
          <p>
            Orijinal marka referansı:{' '}
            <a
              href="https://www.suvari.com.tr"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#E4E0D6]"
            >
              suvari.com.tr
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
