import type { LookbookOutfit } from '@/types/store';

export const LOOKBOOKS: LookbookOutfit[] = [
  {
    id: 'look-executive',
    slug: 'yonetici-is-hayati',
    title: 'Yönetici & İş Hayatı',
    occasion: 'OFİS & PROTOKOL',
    subtitle: 'Ottoman Lacivert Takım + İnovatif Gömlek + Aksesuar Seti',
    description:
      'Sabah yönetim kurulu toplantısından akşam iş yemeğine kadar kırışmadan formunu koruyan eksiksiz yönetici kombini. Belden esneyen konfor kemer ve dik duran yaka teknolojisi bir arada.',
    heroImage: '/images/prod-navy-suit.jpg',
    bundleDiscountPercent: 15,
    items: [
      { slug: 'ottoman-lacivert-slim-fit-takim-elbise', role: 'Ana Parça · Takım Elbise' },
      { slug: 'beyaz-dik-duran-yaka-inovatif-gomlek', role: 'Üst · İnovatif Gömlek' },
      { slug: 'lacivert-grenadin-ipek-kravat-seti', role: 'Tamamlayıcı · İpek Set' },
      { slug: 'konak-taba-el-yapimi-oxford-ayakkabi', role: 'Ayakkabı · Oxford Deri' },
    ],
  },
  {
    id: 'look-gala',
    slug: 'gala-ve-damatlik',
    title: 'Gala & Damatlık',
    occasion: 'DÜĞÜN & ÖZEL DAVET',
    subtitle: 'Siyah Saten Smokin + Pilili Ata Yaka Gömlek + İpek Papyon Seti',
    description:
      'Özel gecelerde zamansız siyah-beyaz kontrastı. Saf ipek saten klapalar, Fransız manşetli pilili gömlek ve oniks kol düğmesi setiyle eksiksiz gala silueti.',
    heroImage: '/images/cat-tuxedo.jpg',
    bundleDiscountPercent: 15,
    items: [
      { slug: 'siyah-saten-sivri-yaka-damatlik-smokin', role: 'Ana Parça · Smokin' },
      { slug: 'pilili-ata-yaka-smokin-gomlegi', role: 'Üst · Smokin Gömleği' },
      { slug: 'ipek-papyon-ve-kol-dugmesi-seti', role: 'Aksesuar · Papyon & Kol Düğmesi' },
    ],
  },
  {
    id: 'look-mediterranean',
    slug: 'akdeniz-smart-casual',
    title: 'Akdeniz Smart Casual',
    occasion: 'GÜNDÜZ DAVETİ & HAFTA SONU',
    subtitle: 'Camel Keten Blazer + Esnek Chino + Merinos Triko Polo',
    description:
      'Astarsız keten-yün blazer ceket ve nefes alan ince merinos polo ile resmiyetten uzaklaşmadan rafine duruş. Sıcak günlerde dahi serin ve düzenli.',
    heroImage: '/images/cat-blazers.jpg',
    bundleDiscountPercent: 15,
    items: [
      { slug: 'camel-keten-yun-astarsiz-blazer-ceket', role: 'Üst · Astarsız Blazer' },
      { slug: 'zeytin-antrasit-merinos-triko-polo', role: 'İç Giyim · Triko Polo' },
      { slug: 'tas-rengi-esnek-chino-pantolon', role: 'Alt · Esnek Chino' },
      { slug: 'suet-kahve-penny-loafer-ayakkabi', role: 'Ayakkabı · Süet Loafer' },
    ],
  },
  {
    id: 'look-winter',
    slug: 'kis-sehir-terziligi',
    title: 'Kış & Şehir Terziliği',
    occasion: 'SOĞUK HAVA & SEYAHAT',
    subtitle: 'Espresso Yün Palto + Antrasit Üç Parça Takım + Oxford Ayakkabı',
    description:
      'Double-face kaşmir dokunuşlu paltonun altında üç parça yelekli antrasit takım elbise. Soğuk kış günlerinde siluetinden ödün vermeyen şehir stili.',
    heroImage: '/images/cat-outerwear.jpg',
    bundleDiscountPercent: 15,
    items: [
      { slug: 'espresso-cift-yuzlu-yun-palto', role: 'Dış Giyim · Yün Palto' },
      { slug: 'antrasit-yelekli-uc-parca-takim-elbise', role: 'Ana Parça · Üç Parça Takım' },
      { slug: 'gok-mavisi-oxford-non-iron-gomlek', role: 'Üst · Non-Iron Gömlek' },
    ],
  },
];
