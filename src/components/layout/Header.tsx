'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  Heart,
  Menu,
  Ruler,
  Search,
  ShoppingBag,
  X,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';

const NAV_LINKS = [
  { label: 'Koleksiyon', href: '/koleksiyon', hasMega: true },
  { label: 'Takım Elbise', href: '/koleksiyon?kategori=takim-elbise', hasMega: true },
  { label: 'Smokin', href: '/koleksiyon?kategori=smokin-damatlik', hasMega: false },
  { label: 'Gömlek & Ceket', href: '/koleksiyon?kategori=gomlek', hasMega: true },
  { label: 'Kombinler', href: '/kombinler', hasMega: false },
  { label: 'Mağazalar', href: '/magazalar', hasMega: false },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuState, setMenuState] = useState({
    path: pathname,
    mega: false,
    mobile: false,
  });

  const megaOpen = menuState.path === pathname && menuState.mega;
  const mobileMenuOpen = menuState.path === pathname && menuState.mobile;

  const setMegaOpen = (open: boolean) =>
    setMenuState((prev) => ({
      path: pathname,
      mega: open,
      mobile: prev.path === pathname ? prev.mobile : false,
    }));

  const setMobileMenuOpen = (updater: boolean | ((v: boolean) => boolean)) =>
    setMenuState((prev) => {
      const current = prev.path === pathname ? prev.mobile : false;
      const next = typeof updater === 'function' ? updater(current) : updater;
      return {
        path: pathname,
        mega: prev.path === pathname ? prev.mega : false,
        mobile: next,
      };
    });

  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    openSizeAdvisor,
  } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = isHome && !scrolled && !megaOpen && !mobileMenuOpen;

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Editorial Announcement Bar */}
      <div className="bg-[#141311] text-[#F7F5F0] border-b border-[#2A2824]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-2 text-[11px] tracking-[0.08em] sm:px-8">
          <p className="truncate">
            <span className="text-[#C7B8A1]">1.500 TL</span> üzeri ücretsiz kargo
            <span className="mx-2 text-[#5B564E]">·</span>
            Mağazalarda ücretsiz paça tadilatı
            <span className="hidden md:inline">
              <span className="mx-2 text-[#5B564E]">·</span>
              İlk siparişte <strong className="font-medium text-white">SVR200</strong> ile 200 TL indirim
            </span>
          </p>
          <Link
            href="/ux-analiz"
            className="ml-4 shrink-0 inline-flex items-center gap-1 border-b border-[#8C6239] pb-0.5 text-[10px] uppercase tracking-[0.18em] text-[#E4E0D6] hover:text-white transition-colors"
          >
            <span>UX Vaka Analizi</span>
            <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        onMouseLeave={() => setMegaOpen(false)}
        className={`relative transition-colors duration-300 ${
          isTransparent
            ? 'bg-gradient-to-b from-[#141311]/75 via-[#141311]/45 to-transparent text-[#F7F5F0]'
            : 'bg-[#F7F5F0]/95 backdrop-blur-md text-[#141311] border-b border-[#E4E0D6]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8 md:h-20">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menüyü aç"
              className="p-1.5 transition-opacity hover:opacity-70"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {/* Left Desktop Navigation */}
          <nav aria-label="Ana menü" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onMouseEnter={() => setMegaOpen(item.hasMega)}
                className="text-[12px] uppercase tracking-[0.14em] font-medium transition-opacity hover:opacity-65 whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Centered Brand Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center leading-none lg:absolute lg:left-1/2 lg:-translate-x-1/2"
          >
            <span className="font-serif text-2xl md:text-[28px] font-semibold tracking-[0.28em] pl-[0.28em]">
              SÜVARİ
            </span>
            <span
              className={`mt-0.5 text-[9px] uppercase tracking-[0.34em] ${
                isTransparent ? 'text-[#E4E0D6]/80' : 'text-[#7A756D]'
              }`}
            >
              EST. 1967
            </span>
          </Link>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Ürün ara"
              className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] transition-opacity hover:opacity-65"
            >
              <Search className="h-4 w-4" strokeWidth={1.6} />
              <span className="hidden xl:inline">Ara</span>
            </button>

            <button
              type="button"
              onClick={() => openSizeAdvisor()}
              aria-label="Terzi Beden Bulucu"
              className="hidden sm:flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] transition-opacity hover:opacity-65"
            >
              <Ruler className="h-4 w-4" strokeWidth={1.6} />
              <span className="hidden xl:inline">Beden Bul</span>
            </button>

            <Link
              href="/koleksiyon?favoriler=1"
              aria-label="Favorilerim"
              className="relative p-1 transition-opacity hover:opacity-65"
            >
              <Heart className="h-4 w-4" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute -right-1.5 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8C6239] px-1 text-[9px] font-semibold text-white tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Sepetim"
              className="relative flex items-center gap-1.5 p-1 text-[11px] uppercase tracking-[0.14em] transition-opacity hover:opacity-65"
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.6} />
              <span className="hidden md:inline">Sepet</span>
              <span
                className={`flex h-5 min-w-[20px] items-center justify-center px-1 text-[10px] font-semibold tabular-nums ${
                  isTransparent
                    ? 'bg-[#F7F5F0] text-[#141311]'
                    : 'bg-[#141311] text-[#F7F5F0]'
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Clean 3-Column Editorial Mega Menu (Replaces 100+ SEO Link Clutter) */}
        {megaOpen && (
          <div className="hidden lg:block border-t border-[#E4E0D6] bg-[#F7F5F0] text-[#141311] shadow-lg">
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-8 py-9">
              <div className="col-span-3 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A756D]">
                  Kategoriler
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/koleksiyon?kategori=takim-elbise"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Takım Elbiseler
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kategori=smokin-damatlik"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Smokin & Damatlık
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kategori=gomlek"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      İnovatif Gömlekler
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kategori=ceket"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Blazer & Tek Ceketler
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kategori=pantolon"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Chino & Smart Casual
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kategori=dis-giyim"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Palto & Dış Giyim
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kategori=ayakkabi-aksesuar"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Ayakkabı & İpek Aksesuar
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-3 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A756D]">
                  Kalıp & Drop Seçimi
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/koleksiyon?kalip=Slim+Fit"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Slim Fit (Drop 6)
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kalip=Regular+Fit"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Regular Fit (Drop 4 Konfor)
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kalip=Kruvaze"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Kruvaze Kesim
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/koleksiyon?kalip=Tailored+Fit"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Tailored Smart Casual
                    </Link>
                  </li>
                  <li className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setMegaOpen(false);
                        openSizeAdvisor();
                      }}
                      className="inline-flex items-center gap-1.5 border border-[#141311] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] hover:bg-[#141311] hover:text-[#F7F5F0] transition-colors"
                    >
                      <Ruler className="h-3.5 w-3.5" />
                      <span>Terzi Beden Bulucu</span>
                    </button>
                  </li>
                </ul>
              </div>

              <div className="col-span-3 space-y-3">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A756D]">
                  Etkinliğe Göre
                </p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <Link
                      href="/kombinler#yonetici-is-hayati"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Yönetici & İş Hayatı
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/kombinler#gala-ve-damatlik"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Düğün, Gala & Damatlık
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/kombinler#akdeniz-smart-casual"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Akdeniz Smart Casual
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/magazalar#randevu"
                      onClick={() => setMegaOpen(false)}
                      className="hover:text-[#8C6239] transition-colors"
                    >
                      Mağazada Ücretsiz Prova
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="col-span-3">
                <Link
                  href="/kombinler"
                  onClick={() => setMegaOpen(false)}
                  className="group block border border-[#E4E0D6] bg-white p-3"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFECE4]">
                    <Image
                      src="/images/prod-navy-suit.jpg"
                      alt="Süvari Kombin Seti"
                      fill
                      sizes="280px"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#8C6239]">
                        Kombin Seti Avantajı
                      </p>
                      <p className="mt-0.5 text-xs font-medium text-[#141311]">
                        Takım + Gömlek %15 İndirim
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-[#7A756D]" />
                  </div>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#E4E0D6] bg-[#F7F5F0] text-[#141311] px-5 py-6 space-y-5">
            <nav className="flex flex-col space-y-3.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between border-b border-[#E4E0D6] pb-3 text-sm uppercase tracking-[0.14em]"
                >
                  <span>{item.label}</span>
                  <ChevronRight className="h-4 w-4 text-[#7A756D]" />
                </Link>
              ))}
              <Link
                href="/ux-analiz"
                className="flex items-center justify-between border-b border-[#E4E0D6] pb-3 text-sm uppercase tracking-[0.14em] text-[#8C6239]"
              >
                <span>UX Vaka Analizi (Sunum)</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openSizeAdvisor();
              }}
              className="flex w-full items-center justify-center gap-2 border border-[#141311] bg-[#141311] py-3 text-xs uppercase tracking-[0.16em] text-[#F7F5F0]"
            >
              <Ruler className="h-4 w-4" />
              <span>Terzi Beden & Drop Bulucu</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
