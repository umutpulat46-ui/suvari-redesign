'use client';

import Link from 'next/link';
import { ArrowRight, Ruler } from 'lucide-react';
import { useStore } from '@/context/StoreContext';

export function HeroActions() {
  const { openSizeAdvisor } = useStore();

  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      <Link
        href="/koleksiyon"
        className="inline-flex items-center gap-2.5 bg-[#F7F5F0] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#141311] transition-colors hover:bg-[#C7B8A1]"
      >
        <span>Koleksiyonu Keşfet</span>
        <ArrowRight className="h-4 w-4" />
      </Link>
      <button
        type="button"
        onClick={() => openSizeAdvisor()}
        className="inline-flex items-center gap-2 border border-[#F7F5F0]/70 bg-[#141311]/35 px-6 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] backdrop-blur-sm transition-colors hover:bg-[#F7F5F0] hover:text-[#141311]"
      >
        <Ruler className="h-4 w-4" />
        <span>Terzi Beden Bulucu</span>
      </button>
    </div>
  );
}
