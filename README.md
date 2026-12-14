# SÜVARİ — Full-Stack UX/UI Redesign (`suvari.com.tr`)

Türkiye’nin 1967’den bu yana köklü erkek giyim markası **Süvari**’nin (`suvari.com.tr`) mevcut online mağazası üzerine yapılan sezgisel UX denetimi (heuristic audit) ve Next.js App Router tabanlı full-stack yeniden tasarım çalışmasıdır.

## Öne Çıkan UX İyileştirmeleri

- **Sadeleştirilmiş Bilgi Mimarisi:** 100+ SEO bağlantılı karmaşık mega menü yerine 6 ana başlık ve 3 sütunlu editoryal mega menü; tüm renk/kalıp/beden kırılımları URL senkronize `/koleksiyon` fasetli filtreleme sistemine taşındı.
- **1 Tıklamayla Hızlı Beden Ekleme:** Ürün kartlarında hover ile açılan *Hızlı Beden Ekle* barı sayesinde sepete ekleme adımı 4+ tıklamadan 1 tıklamaya düşürüldü.
- **Terzi Beden & Drop Bulucu:** Boy, kilo, vücut yapısı ve kalıp tercihine göre Drop 6 / Drop 4, takım bedeni, gömlek yaka ölçüsü (cm) ve pantolon eşleşmesi hesaplayan deterministik algoritma.
- **İnteraktif Kombin Stüdyosu (`/kombinler`):** Süvari’nin *Takım Elbise + Gömlek* set kampanyasını tek ekranda yöneten, parçaların bedenlerini seçip tek tıkla sepete ekleyen ve **%15 Kombin Seti İndirimi** uygulayan deneyim.
- **Omnichannel Mağaza & Terzi Randevusu (`/magazalar`):** Şehir bazlı mağaza arama, stok sorgulama ve ücretsiz paça tadilatı / damatlık prova randevu sistemi.
- **UX Vaka Analizi (`/ux-analiz`):** Mevcut `suvari.com.tr` bulguları ile yeni tasarımın karşılaştırmalı vaka sunum sayfası.

## Teknik Mimari

- **Framework:** Next.js 16 (App Router, React Server Components, TypeScript)
- **Stil:** Tailwind CSS v4, `Cormorant Garamond` + `Plus Jakarta Sans` (`latin-ext` Türkçe karakter desteği)
- **API Endpoint’leri:**
  - `GET /api/products` — Çoklu faset filtreleme ve sıralama
  - `GET /api/products/[slug]` — Ürün detay, tamamlayıcı kombin ve mağaza stok sorgusu
  - `POST /api/cart/quote` — Kombin Seti (%15), kupon (`SVR200`, `HOSGELDIN10`, `DAMAT15`) ve FrizbiCard %5 puan hesaplaması
  - `POST /api/orders` — Kargo veya mağazadan teslim sipariş oluşturma
  - `POST /api/appointments` — Terzi ve damatlık prova randevu kaydı

## Kurulum & Çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:3000` adresini açabilirsiniz.
