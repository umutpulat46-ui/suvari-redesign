import Link from 'next/link';
import { ArrowRight, Check, Layers, Ruler, ShieldCheck, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'UX Vaka Analizi | suvari.com.tr Yeniden Tasarım Raporu',
  description:
    'suvari.com.tr mevcut kullanıcı deneyiminin sezgisel (heuristic) analizi ve yeni full-stack tasarım mimarisi.',
};

const AUDIT_FINDINGS = [
  {
    id: '01',
    problem: '875 KB Ham HTML Yükü ve Dağınık Bilgi Mimarisi',
    diagnosis:
      'suvari.com.tr ana sayfası ilk istekte 875 KB ham HTML ve yoğun DOM düğümü yüklüyor; SEO metin blokları ürün keşfini gölgeliyor.',
    solution:
      'Next.js App Router sunucu bileşenleri (RSC) ile temiz semantik DOM, optimize AVIF/WebP görseller ve editoryal vitrin hiyerarşisi kuruldu.',
    impact: 'Daha düşük bilişsel yük, yüksek İlk İçerik Boyaması (LCP) ve net görsel odak.',
  },
  {
    id: '02',
    problem: '100+ Linkli Mega Menü Yorgunluğu (Hick Yasası İhlali)',
    diagnosis:
      'Renk ve kalıp varyasyonları (“Siyah Takım Elbise”, “Lacivert Takım Elbise”, “Slim Fit Gömlek”, “Uzun Kollu Gömlek”) üst navigasyona yığılmış durumda.',
    solution:
      'Üst menü 6 ana başlığa indirildi; tüm renk, kalıp ve beden kırılımları URL senkronize Fasetli Katalog (/koleksiyon) yan paneline taşındı.',
    impact: 'Karar verme süresi kısaldı; arama ve filtreleme tek etkileşimde toplanır hale geldi.',
  },
  {
    id: '03',
    problem: 'Drop 6 / Drop 4 ve Beden Belirsizliği (Yüksek İade Riski)',
    diagnosis:
      'Erkek giyiminde en büyük sürtünme noktası olan Drop 4 / Drop 6 farkı ve gömlek yaka ölçüsü yalnızca statik tablolarda gizli.',
    solution:
      'Boy, kilo, vücut yapısı ve kalıp tercihine göre deterministik öneri veren interaktif “Terzi Beden & Drop Bulucu” PDP içine ve üst menüye entegre edildi.',
    impact: 'İlk siparişte doğru beden güveni artırıldı; iade kaynaklı operasyon maliyeti hedeflendi.',
  },
  {
    id: '04',
    problem: '4+ Tıklamalı Sepete Ekleme Hunisi',
    diagnosis:
      'Ürün listeleme kartlarından doğrudan beden seçip sepete eklemek mümkün değil; kullanıcı her ürün için detay sayfasına girmek zorunda kalıyor.',
    solution:
      'Ürün kartlarına “Hızlı Beden Ekle” (1-Click Quick-Size Hover Bar) eklendi. Beden seçimi kart üzerinden 1 tıklamayla sepete aktarılıyor.',
    impact: 'Sepete ekleme adımları 4 tıklamadan 1 tıklamaya düşürüldü.',
  },
  {
    id: '05',
    problem: 'Kampanya & Kombin Keşfinin Kopukluğu',
    diagnosis:
      'Süvari’nin en güçlü ticari önerisi olan “Takım Elbise + Gömlek + Kravat” set kampanyası ürün sayfalarında pasif banner olarak kalıyor.',
    solution:
      'İnteraktif “Kombin Stüdyosu” (/kombinler) ve sunucu taraflı fiyat motoru (/api/cart/quote) ile Takım + Gömlek eşleşmesinde %15 indirim canlı hesaplanıyor.',
    impact: 'Sepet ortalama sipariş tutarını (AOV) yükselten doğal çapraz satış akışı kuruldu.',
  },
];

const COMPARISON_ROWS = [
  {
    metric: 'Üst Menü Seçenek Sayısı',
    before: '100+ SEO bağlantılı karmaşık mega menü',
    after: '6 ana kategori + 3 sütunlu editoryal mega menü',
  },
  {
    metric: 'Sepete Ekleme Adımı',
    before: '4+ tıklama (Kart → PDP → Beden → Sepet)',
    after: '1 tıklama (Kart üzerinde Hızlı Beden Barı)',
  },
  {
    metric: 'Beden & Drop Rehberi',
    before: 'Statik tablo / tahmin yürütme',
    after: 'Canlı Terzi Beden & Drop 6/4 Hesaplayıcı',
  },
  {
    metric: 'Kombin Seti Kampanyası',
    before: 'Statik görsel bannerlar',
    after: 'İnteraktif Kombin Stüdyosu + Otomatik %15 Quote API',
  },
  {
    metric: 'Omnichannel Mağaza Bağlantısı',
    before: 'Ayrı statik mağaza listesi',
    after: 'Mağaza stok sorgusu + Online Terzi Randevu API',
  },
  {
    metric: 'Mimari & Performans',
    before: '875 KB ham HTML · Legacy şablon',
    after: 'Next.js App Router · TypeScript · 5 REST API Endpoint',
  },
];

const COLOR_TOKENS = [
  { name: 'Warm Alabaster', hex: '#F7F5F0', role: 'Ana Tuval (Canvas)' },
  { name: 'Limestone Stone', hex: '#EFECE4', role: 'İkincil Yüzey & Kart Zemini' },
  { name: 'Charcoal Ink', hex: '#141311', role: 'Birincil Tipografi & CTA' },
  { name: 'Ottoman Navy', hex: '#162133', role: 'Marka Vurgu & İnovatif Etiketi' },
  { name: 'Burnished Cognac', hex: '#8C6239', role: 'Terzi Detay & Aksesuar Vurgusu' },
  { name: 'Tailor Forest', hex: '#2B5B44', role: 'Stok & Kombin Tasarruf Durumu' },
];

export default function UxAnalizPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-8 sm:py-16 space-y-16">
      {/* Executive Header */}
      <header className="border-b border-[#E4E0D6] pb-10">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6239]">
          UX/UI Vaka Analizi &amp; Full-Stack Mimari Sunumu
        </p>
        <h1 className="mt-3 font-serif text-4xl font-medium leading-tight sm:text-6xl">
          suvari.com.tr Yeniden Tasarım Raporu
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#4A4741] sm:text-base">
          Bu çalışma; Türkiye’nin 1967 köklü erkek giyim markası{' '}
          <strong className="text-[#141311]">Süvari</strong>’nin mevcut online
          mağazasındaki (suvari.com.tr) kullanılabilirlik darboğazlarını sezgisel
          denetimle tespit edip, sıfırdan modern bir editoryal e-ticaret deneyimi ve
          full-stack API mimarisiyle çözmek üzere hazırlanmıştır.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#141311] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F7F5F0]"
          >
            <span>Canlı Vitrine Dön</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/kombinler"
            className="border border-[#141311] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#141311] hover:bg-white"
          >
            Kombin Stüdyosunu Test Et
          </Link>
        </div>
      </header>

      {/* 1. Heuristic Audit Findings */}
      <section className="space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239]">
            Bölüm 01 · Sezgisel UX Denetimi
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium">
            Mevcut Sitede Tespit Edilen 5 Kritik Sorun ve Çözümleri
          </h2>
        </div>

        <div className="space-y-4">
          {AUDIT_FINDINGS.map((item) => (
            <article
              key={item.id}
              className="grid grid-cols-1 border border-[#E4E0D6] bg-white lg:grid-cols-12"
            >
              <div className="border-b border-[#E4E0D6] bg-[#EFECE4] p-6 lg:col-span-4 lg:border-b-0 lg:border-r">
                <span className="font-serif text-2xl font-semibold text-[#8C6239]">
                  {item.id}
                </span>
                <h3 className="mt-2 text-base font-semibold text-[#141311]">
                  {item.problem}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4A4741]">
                  {item.diagnosis}
                </p>
              </div>
              <div className="flex flex-col justify-between p-6 lg:col-span-8">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-[#2B5B44] font-semibold">
                    Uygulanan UX &amp; Mühendislik Çözümü
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#141311]">
                    {item.solution}
                  </p>
                </div>
                <p className="mt-4 flex items-center gap-2 border-t border-[#E4E0D6] pt-3 text-xs text-[#4A4741]">
                  <Check className="h-4 w-4 shrink-0 text-[#2B5B44]" />
                  <span>
                    <strong>Sonuç:</strong> {item.impact}
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Before vs After Comparison Table */}
      <section className="space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239]">
            Bölüm 02 · Karşılaştırmalı Değerlendirme
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium">
            Önceki Deneyim vs. Yeni Tasarım
          </h2>
        </div>

        <div className="overflow-x-auto border border-[#E4E0D6] bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E4E0D6] bg-[#141311] text-[#F7F5F0] text-[11px] uppercase tracking-[0.16em]">
                <th className="px-5 py-4 font-medium">Boyut</th>
                <th className="px-5 py-4 font-medium">Eski (suvari.com.tr)</th>
                <th className="px-5 py-4 font-medium">Yeni Tasarım (Süvari 2026)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E0D6]">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.metric} className="hover:bg-[#F7F5F0]/60">
                  <td className="px-5 py-4 font-medium text-[#141311]">{row.metric}</td>
                  <td className="px-5 py-4 text-xs text-[#7A756D]">{row.before}</td>
                  <td className="px-5 py-4 text-xs font-medium text-[#2B5B44]">
                    {row.after}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Design System Tokens */}
      <section className="space-y-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239]">
            Bölüm 03 · Tasarım Sistemi (Design Tokens)
          </p>
          <h2 className="mt-1 font-serif text-3xl font-medium">
            Editoryal Renk Paleti &amp; Tipografi Hiyerarşisi
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {COLOR_TOKENS.map((token) => (
            <div key={token.hex} className="border border-[#E4E0D6] bg-white p-3">
              <div
                className="h-20 w-full border border-[#E4E0D6]"
                style={{ backgroundColor: token.hex }}
              />
              <p className="mt-3 text-xs font-semibold text-[#141311]">{token.name}</p>
              <p className="text-[11px] font-mono text-[#7A756D]">{token.hex}</p>
              <p className="mt-1 text-[10px] text-[#4A4741]">{token.role}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-[#E4E0D6] bg-white p-6 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D]">
              Başlık Tipografisi · Cormorant Garamond
            </p>
            <p className="font-serif text-4xl font-medium">
              Terzilik Zarafeti &amp; Hikâye Anlatımı
            </p>
            <p className="text-xs text-[#4A4741]">
              Türkçe karakter seti (latin-ext: ğ, ü, ş, ı, İ, ö, ç) tam destekli yüksek
              kontrastlı editoryal serif.
            </p>
          </div>
          <div className="border border-[#E4E0D6] bg-white p-6 space-y-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D]">
              Arayüz &amp; Fiyat Tipografisi · Plus Jakarta Sans
            </p>
            <p className="text-2xl font-semibold tabular-nums">
              ₺7.490 · Slim Fit · Drop 6
            </p>
            <p className="text-xs text-[#4A4741]">
              <code>tabular-nums</code> hizalamalı fiyat gösterimi, 1px keskin kenarlıklar
              ve yüksek okunabilirlikli mikro etiketler.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Full-Stack Architecture */}
      <section className="border border-[#E4E0D6] bg-[#141311] p-8 text-[#F7F5F0] sm:p-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#C7B8A1]">
          Bölüm 04 · Full-Stack Teknik Mimari
        </p>
        <h2 className="mt-2 font-serif text-3xl font-medium">
          Next.js App Router + 5 Canlı REST API Endpoint
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[#2A2824] p-5 space-y-2">
            <Layers className="h-5 w-5 text-[#C7B8A1]" />
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
              GET /api/products
            </h3>
            <p className="text-xs text-[#A9A297]">
              Kategori, kalıp, renk, beden, fiyat ve sıralama destekli sunucu kataloğu.
            </p>
          </div>
          <div className="border border-[#2A2824] p-5 space-y-2">
            <Sparkles className="h-5 w-5 text-[#C7B8A1]" />
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
              POST /api/cart/quote
            </h3>
            <p className="text-xs text-[#A9A297]">
              %15 Kombin Seti, <code>SVR200</code> / <code>DAMAT15</code> kupon ve
              FrizbiCard puan motoru.
            </p>
          </div>
          <div className="border border-[#2A2824] p-5 space-y-2">
            <ShieldCheck className="h-5 w-5 text-[#C7B8A1]" />
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
              POST /api/orders
            </h3>
            <p className="text-xs text-[#A9A297]">
              Adrese kargo veya mağazadan teslim seçenekli sipariş doğrulama servisi.
            </p>
          </div>
          <div className="border border-[#2A2824] p-5 space-y-2">
            <Ruler className="h-5 w-5 text-[#C7B8A1]" />
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em]">
              POST /api/appointments
            </h3>
            <p className="text-xs text-[#A9A297]">
              Mağaza bazlı damatlık prova ve ücretsiz paça tadilatı rezervasyon API’si.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
