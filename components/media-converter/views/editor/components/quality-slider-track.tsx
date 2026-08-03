'use client';

import { memo } from 'react';

interface QualitySliderTrackProps {
  c: number;
  dynamicColor: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const QualitySliderTrack = memo(function QualitySliderTrack({
  c,
  dynamicColor,
  handleChange,
}: QualitySliderTrackProps) {
  return (
    <div className="relative pt-3 pb-1" dir="ltr">
      {/* Fill track visualization */}
      <div className="absolute top-[22px] left-0 h-1.5 rounded-lg bg-zinc-800/80 pointer-events-none w-full" />
      <div 
        className="absolute top-[22px] left-0 h-1.5 rounded-lg pointer-events-none"
        style={{
          width: `${((c - 1) / 99) * 100}%`,
          background: `linear-gradient(90deg, rgb(168, 85, 247) 0%, ${dynamicColor} 100%)`
        }}
      />

      <input
        type="range"
        min="1"
        max="100"
        step="1"
        value={c}
        onChange={handleChange}
        aria-label="میزان فشرده‌سازی"
        aria-valuetext={`فشرده‌سازی ${c}٪`}
        dir="ltr"
        className="w-full accent-white cursor-pointer h-2 bg-transparent rounded-lg appearance-none relative z-10 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_15px_rgba(255,255,255,0.4)] [&::-webkit-slider-thumb]:translate-y-[3px] [&::-moz-range-thumb]:translate-y-[3px] hover:[&::-webkit-slider-thumb]:scale-125 active:[&::-webkit-slider-thumb]:scale-110 [&::-webkit-slider-thumb]:transition-all [&::-webkit-slider-thumb]:cursor-grab active:[&::-webkit-slider-thumb]:cursor-grabbing"
      />

      <div className="flex justify-between mt-2.5 text-[10px] text-zinc-600 font-sans px-0.5 select-none" dir="ltr">
        <span>۱٪</span>
        <span>۲۵٪</span>
        <span>۵۰٪</span>
        <span>۷۵٪</span>
        <span>۱۰۰٪</span>
      </div>
    </div>
  );
});
