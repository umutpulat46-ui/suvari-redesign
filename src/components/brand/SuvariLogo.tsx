import React from 'react';

interface SuvariLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
}

export function SuvariLogo({ variant = 'dark', compact = false }: SuvariLogoProps) {
  const textColor = variant === 'light' ? 'text-[#F7F5F0]' : 'text-[#141311]';
  const subColor = variant === 'light' ? 'text-[#C7B8A1]' : 'text-[#8C6239]';
  const strokePrimary = variant === 'light' ? '#F7F5F0' : '#141311';
  const strokeAccent = variant === 'light' ? '#C7B8A1' : '#8C6239';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Architectural Heraldic Crest — Geometric Shield + Stirrup/Lapel Monogram */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer octagonal architectural frame */}
        <polygon
          points="12,3 28,3 37,12 37,28 28,37 12,37 3,28 3,12"
          stroke={strokePrimary}
          strokeWidth="1.25"
        />
        {/* Inner fine tailor frame */}
        <polygon
          points="13.5,6 26.5,6 34,13.5 34,26.5 26.5,34 13.5,34 6,26.5 6,13.5"
          stroke={strokeAccent}
          strokeWidth="0.75"
          strokeOpacity="0.85"
        />
        {/* Stylized 'S' & Equestrian Stirrup Crest */}
        <path
          d="M24.5 14.2C24.5 12.1 22.6 10.8 20 10.8C17.3 10.8 15.5 12.2 15.5 14.1C15.5 16.4 18 17.3 20.5 18.2C23.1 19.1 25 20.2 25 22.8C25 25.1 22.9 26.8 19.9 26.8C17.1 26.8 15.2 25.3 15 23.1"
          stroke={strokePrimary}
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        {/* Subtle vertical tailor pin / lance axis */}
        <line
          x1="20"
          y1="8.2"
          x2="20"
          y2="10.8"
          stroke={strokeAccent}
          strokeWidth="1.2"
        />
        <line
          x1="20"
          y1="26.8"
          x2="20"
          y2="29.8"
          stroke={strokeAccent}
          strokeWidth="1.2"
        />
        {/* Diamond accent */}
        <polygon points="20,30.3 21.3,31.6 20,32.9 18.7,31.6" fill={strokeAccent} />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[21px] sm:text-[24px] font-semibold tracking-[0.24em] ${textColor}`}
        >
          SÜVARİ
        </span>
        {!compact && (
          <span
            className={`mt-0.5 text-[8.5px] uppercase tracking-[0.32em] font-medium ${subColor}`}
          >
            TERZİLİK · 1967
          </span>
        )}
      </span>
    </span>
  );
}
