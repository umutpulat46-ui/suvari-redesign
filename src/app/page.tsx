import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, MapPin, Ruler, Scissors, Sparkles } from 'lucide-react';
import { CATEGORY_CARDS, PRODUCTS } from '@/data/products';
import { LOOKBOOKS } from '@/data/lookbooks';
import { HeroActions } from '@/components/home/HeroActions';
import { FeaturedShowcase } from '@/components/home/FeaturedShowcase';

export default function HomePage() {
  return (
    <div className="bg-[#F7F5F0] text-[#141311]">
      {/* 1. HERO CAMPAIGN SECTION */}
      <section className="relative min-h-[78vh] w-full overflow-hidden bg-[#141311] flex items-end md:items-center">
        <Image
          src="/images/hero-campaign.jpg"
          alt="Süvari 2026 Erkek Terzilik Koleksiyonu"
          fill
          priority
          sizes="100vw"
          className="object-cover object-top md:object-center"
        />
        {/* Editorial Left-Weighted Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/90 via-[#141311]/45 to-[#141311]/25 md:bg-gradient-to-r md:from-[#141311]/85 md:via-[#141311]/45 md:to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-8 md:py-24">
          <div className="max-w-xl text-[#F7F5F0]">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C7B8A1]">
              Sonbahar / İlkbahar Terzilik Seçkisi · Est. 1967
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.06] tracking-tight sm:text-6xl lg:text-[68px]">
              1967&apos;den Beri <br />
              <span className="italic font-normal text-[#E4E0D6]">Modern Terzi</span>{' '}
              Zarafeti
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#E4E0D6]/90 sm:text-base">
              Süper 120s İtalyan yün takım elbiseler, dik duran yaka inovatif gömlekler ve
              vücut oranınıza özel Drop 6 / Drop 4 kalıplar tek bir sade deneyimde.
            </p>
            <HeroActions />
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL CATEGORY GRID (Replaces cluttered link lists) */}
      <section className="mx-auto max-w-[1440px] px-4 pt-20 pb-8 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
              Kategori Mimarisi
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium sm:text-4xl">
              Her Ana Uygun Kalıp ve Doku
            </h2>
          </div>
          <Link
            href="/koleksiyon"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#4A4741] hover:text-[#141311]"
          >
            <span>Tüm Kategoriler</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.slug}
              href={`/koleksiyon?kategori=${cat.slug}`}
              className="group relative block aspect-[4/5] overflow-hidden border border-[#E4E0D6] bg-[#EFECE4]"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141311]/85 via-[#141311]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#F7F5F0]">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#C7B8A1] tabular-nums">
                  {cat.count} Küratörlü Parça
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-medium sm:text-3xl">
                    {cat.title}
                  </h3>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#E4E0D6]/85">
                  {cat.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS WITH INTERACTIVE TABS & 1-CLICK QUICK SIZE */}
      <FeaturedShowcase products={PRODUCTS} />

      {/* 4. SÜVARİ İNOVATİF & KOMBİN SETİ SPLIT SHOWCASE */}
      <section className="border-y border-[#E4E0D6] bg-[#EFECE4]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-12">
          <div className="relative min-h-[380px] lg:col-span-6 lg:min-h-[540px]">
            <Image
              src="/images/prod-navy-suit.jpg"
              alt="Süvari İnovatif Koleksiyon ve Kombin Seti"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
          <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:col-span-6 lg:px-16">
            <div className="inline-flex w-fit items-center gap-2 border border-[#8C6239]/40 bg-white px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#8C6239]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Süvari Innovative &amp; Kombin Avantajı</span>
            </div>
            <h2 className="mt-5 font-serif text-3xl font-medium leading-tight sm:text-4xl">
              Gün Boyu Konfor İçin Geliştirilen Terzilik Detayları
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4741]">
              Süvari’nin gerçek kullanıcı ihtiyaçlarından doğan İnovatif serisi, klasik şıklığı
              kısıtlayıcı olmaktan çıkarır. Üstelik sepetinizde{' '}
              <strong className="text-[#141311]">Takım Elbise + Gömlek</strong> eşleştiğinde{' '}
              <strong className="text-[#2B5B44]">%15 Kombin Seti İndirimi</strong> otomatik
              tanımlanır.
            </p>

            <ul className="mt-7 space-y-3.5 border-t border-[#D8D3C7] pt-6 text-sm">
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                <span>
                  <strong className="font-medium">Dik Duran İnovatif Yaka:</strong> Kravatsız
                  kullanımda dahi ceket altında çökmeden diri duruşunu korur.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                <span>
                  <strong className="font-medium">Belden 4 cm Esneyen Kemer:</strong> Otururken
                  ve seyahatte ekstra rahatlık sağlayan gizli pantolon mekanizması.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6239]" />
                <span>
                  <strong className="font-medium">Drop 6 &amp; Drop 4 Kalıp Rehberi:</strong>{' '}
                  Omuz-bel oranınıza en uygun kesimi saniyeler içinde belirleyin.
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/kombinler"
                className="inline-flex items-center gap-2 bg-[#141311] px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] hover:bg-[#162133] transition-colors"
              >
                <span>Kombin Stüdyosunu Aç</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/koleksiyon?kategori=gomlek"
                className="border border-[#141311] px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#141311] hover:bg-white transition-colors"
              >
                İnovatif Gömlekler
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OCCASION LOOKBOOK STRIP */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
              Stil Rehberi · Tek Tıkla Kombin
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium sm:text-4xl">
              Etkinliğe Göre Küratörlü Kombinler
            </h2>
          </div>
          <Link
            href="/kombinler"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#141311] hover:text-[#8C6239]"
          >
            <span>Tüm Kombinleri İncele</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {LOOKBOOKS.slice(0, 3).map((look) => (
            <Link
              key={look.id}
              href={`/kombinler#${look.slug}`}
              className="group border border-[#E4E0D6] bg-white transition-colors hover:border-[#141311]"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFECE4]">
                <Image
                  src={look.heroImage}
                  alt={look.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 bg-[#141311]/90 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F7F5F0]">
                  {look.occasion}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-2xl font-medium text-[#141311]">
                  {look.title}
                </h3>
                <p className="mt-1 text-xs text-[#7A756D]">{look.subtitle}</p>
                <div className="mt-4 flex items-center justify-between border-t border-[#E4E0D6] pt-3 text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-[#2B5B44] font-medium">
                    %{look.bundleDiscountPercent} Set İndirimi
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#141311] group-hover:text-[#8C6239]">
                    Kombini Kur <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 6. 1967 ATELIER HERITAGE & ARCHITECTURAL TRUST PROMISES */}
      <section className="border-t border-[#E4E0D6] bg-white">
        <div className="mx-auto max-w-[1440px] px-4 py-20 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden border border-[#E4E0D6] bg-[#EFECE4]">
                <Image
                  src="/images/atelier-craft.jpg"
                  alt="Süvari 1967 Terzi Atölyesi ve Kumaş İşçiliği"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="space-y-5 lg:col-span-6 lg:pl-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
                Köklerimiz · 1967 – 2026
              </p>
              <h2 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">
                Yarım Asrı Aşan Terzilik Disiplini, 9 Ülkede 500’e Yakın Nokta
              </h2>
              <p className="text-sm leading-relaxed text-[#4A4741]">
                1967’de başlayan hazır giyim yolculuğumuz, 1997’de gömlek uzmanlığıyla
                perakendeye taşındı. Bugün Türkiye’de 180’den fazla mağaza ve yurt dışında
                40’ı aşkın noktada her beden tipine saygı duyan kalıplar üretiyoruz.
              </p>
              <div className="pt-2">
                <Link
                  href="/magazalar"
                  className="inline-flex items-center gap-2 border border-[#141311] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#141311] hover:bg-[#141311] hover:text-[#F7F5F0] transition-colors"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Mağazalar &amp; Ücretsiz Terzi Randevusu</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px bg-[#E4E0D6] border border-[#E4E0D6] sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-[#F7F5F0] p-6 space-y-2">
              <Scissors className="h-5 w-5 text-[#8C6239]" strokeWidth={1.5} />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                Ücretsiz Paça &amp; Bel Tadilatı
              </h3>
              <p className="text-xs leading-relaxed text-[#4A4741]">
                Online aldığınız tüm takım ve pantolonların paça ayarı 180+ Süvari mağazasında
                ücretsiz yapılır.
              </p>
            </div>
            <div className="bg-[#F7F5F0] p-6 space-y-2">
              <Ruler className="h-5 w-5 text-[#8C6239]" strokeWidth={1.5} />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                Drop 6 &amp; Drop 4 Uzmanlığı
              </h3>
              <p className="text-xs leading-relaxed text-[#4A4741]">
                Terzi Beden Bulucu ile omuz ve bel oranınıza göre iade gerektirmeyen doğru
                bedeni seçin.
              </p>
            </div>
            <div className="bg-[#F7F5F0] p-6 space-y-2">
              <Sparkles className="h-5 w-5 text-[#8C6239]" strokeWidth={1.5} />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                FrizbiCard %5 Puan
              </h3>
              <p className="text-xs leading-relaxed text-[#4A4741]">
                Her online ve mağaza alışverişinizde %5 Frizbi Puan biriktirin, sonraki
                kombinlerinizde harcayın.
              </p>
            </div>
            <div className="bg-[#F7F5F0] p-6 space-y-2">
              <MapPin className="h-5 w-5 text-[#8C6239]" strokeWidth={1.5} />
              <h3 className="text-xs font-semibold uppercase tracking-[0.16em]">
                Mağazadan 2 Saatte Teslim
              </h3>
              <p className="text-xs leading-relaxed text-[#4A4741]">
                Siparişinizi adresinize sigortalı kargo ile isteyin ya da seçili mağazadan 2
                saatte teslim alın.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
