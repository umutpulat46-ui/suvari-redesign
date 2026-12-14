'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Check, Ruler, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  calculateTailorSize,
  type BodyBuild,
  type FitPreference,
} from '@/lib/size-advisor';

export function SizeAdvisorModal() {
  const { isSizeAdvisorOpen, closeSizeAdvisor, applySizeRecommendation } = useStore();

  const [heightCm, setHeightCm] = useState(179);
  const [weightKg, setWeightKg] = useState(78);
  const [build, setBuild] = useState<BodyBuild>('standart');
  const [fitPreference, setFitPreference] = useState<FitPreference>('slim');

  const result = useMemo(
    () => calculateTailorSize({ heightCm, weightKg, build, fitPreference }),
    [heightCm, weightKg, build, fitPreference]
  );

  if (!isSizeAdvisorOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={closeSizeAdvisor}
        className="fixed inset-0 bg-[#141311]/60 backdrop-blur-[2px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tailor-advisor-title"
        className="relative z-10 w-full max-w-2xl border border-[#E4E0D6] bg-[#F7F5F0] text-[#141311] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#E4E0D6] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <Ruler className="h-5 w-5 text-[#8C6239]" />
            <div>
              <h2 id="tailor-advisor-title" className="font-serif text-2xl font-medium">
                Süvari Terzi Beden &amp; Drop Bulucu
              </h2>
              <p className="text-[11px] uppercase tracking-[0.16em] text-[#7A756D]">
                Drop 6 &amp; Drop 4 Ölçü Algoritması
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={closeSizeAdvisor}
            aria-label="Kapat"
            className="p-1.5 text-[#4A4741] hover:text-[#141311]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 p-6 md:grid-cols-12">
          {/* Controls */}
          <div className="space-y-5 md:col-span-6">
            <div>
              <div className="flex justify-between text-xs font-medium">
                <label htmlFor="height-range">Boyunuz</label>
                <span className="tabular-nums text-[#162133]">{heightCm} cm</span>
              </div>
              <input
                id="height-range"
                type="range"
                min={160}
                max={202}
                value={heightCm}
                onChange={(e) => setHeightCm(Number(e.target.value))}
                className="mt-2 w-full accent-[#162133]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium">
                <label htmlFor="weight-range">Kilonuz</label>
                <span className="tabular-nums text-[#162133]">{weightKg} kg</span>
              </div>
              <input
                id="weight-range"
                type="range"
                min={54}
                max={130}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="mt-2 w-full accent-[#162133]"
              />
            </div>

            <div>
              <p className="text-xs font-medium">Vücut Yapısı</p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'atletik', label: 'Atletik' },
                    { id: 'standart', label: 'Standart' },
                    { id: 'genis', label: 'Geniş' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBuild(item.id)}
                    className={`border py-2 text-xs transition-colors ${
                      build === item.id
                        ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                        : 'border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-medium">Kalıp Tercihi</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'slim', label: 'Slim Fit (Vücuda Oturan)' },
                    { id: 'regular', label: 'Regular Fit (Rahat)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFitPreference(item.id)}
                    className={`border px-3 py-2 text-xs transition-colors ${
                      fitPreference === item.id
                        ? 'border-[#141311] bg-[#141311] text-[#F7F5F0]'
                        : 'border-[#D8D3C7] bg-white text-[#4A4741] hover:border-[#141311]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tailor Recommendation Output */}
          <div className="flex flex-col justify-between border border-[#E4E0D6] bg-white p-5 md:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#8C6239]">
                  Önerilen Terzi Ölçüsü
                </span>
                <span className="bg-[#2B5B44]/10 px-2 py-0.5 text-[10px] font-medium text-[#2B5B44]">
                  {result.confidence}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-[#E4E0D6] py-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A756D]">
                    Takım &amp; Ceket
                  </p>
                  <p className="mt-0.5 font-serif text-3xl font-semibold text-[#141311] tabular-nums">
                    {result.suitSize}{' '}
                    <span className="text-base font-sans font-medium text-[#8C6239]">
                      ({result.drop})
                    </span>
                  </p>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A756D]">
                    Gömlek &amp; Yaka
                  </p>
                  <p className="mt-0.5 font-serif text-3xl font-semibold text-[#141311] tabular-nums">
                    {result.shirtSize}{' '}
                    <span className="text-base font-sans font-medium text-[#4A4741]">
                      / {result.collarCm} cm
                    </span>
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs text-[#4A4741]">
                Pantolon Eşleşmesi: <strong className="text-[#141311]">{result.trouserSize}</strong>
              </p>

              <p className="mt-3 text-xs leading-relaxed text-[#4A4741]">
                {result.tailorNote}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={() =>
                  applySizeRecommendation(result.suitSize, result.drop, result.shirtSize)
                }
                className="flex w-full items-center justify-center gap-2 bg-[#141311] py-3 text-xs uppercase tracking-[0.16em] text-[#F7F5F0] hover:bg-[#162133] transition-colors"
              >
                <Check className="h-4 w-4" />
                <span>Bu Ölçüyü Uygula</span>
              </button>
              <Link
                href={`/koleksiyon?beden=${result.suitSize}`}
                onClick={closeSizeAdvisor}
                className="block w-full border border-[#D8D3C7] py-2.5 text-center text-[11px] uppercase tracking-[0.16em] text-[#4A4741] hover:border-[#141311] hover:text-[#141311] transition-colors"
              >
                {result.suitSize} Beden Ürünleri Listele
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
