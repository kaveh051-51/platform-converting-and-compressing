import { memo, useId } from 'react';
import { motion } from 'motion/react';
import { AUDIO_BITRATES } from '../../core/constants';

interface AudioBitrateSliderProps {
  targetQuality: string;
  setTargetQuality: (q: string) => void;
  isConverting: boolean;
  isDone: boolean;
}

export const AudioBitrateSlider = memo(function AudioBitrateSlider({
  targetQuality,
  setTargetQuality,
  isConverting,
  isDone,
}: AudioBitrateSliderProps) {
  const labelId = useId();
  const index = Math.max(0, AUDIO_BITRATES.findIndex(b => b.value === targetQuality));
  const currentObj = AUDIO_BITRATES[index] || AUDIO_BITRATES[2];

  return (
    <div className="flex flex-col gap-4 bg-zinc-900/40 backdrop-blur-md p-5 rounded-2xl border border-zinc-800/50">
      <div className="flex justify-between items-center text-sm">
        <motion.span
          key={currentObj.label}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-medium text-zinc-100"
          id={labelId}
        >
          {currentObj.label}
        </motion.span>
      </div>
      <div className="relative pt-2 pb-1">
        <input
                  type="range"
                  min="0"
                  max={AUDIO_BITRATES.length - 1}
                  step="1"
                  value={index}
                  onChange={(e) => setTargetQuality(AUDIO_BITRATES[parseInt(e.target.value)].value)}
                  disabled={isConverting || isDone}
                  aria-labelledby={labelId}
                  aria-valuetext={`${currentObj.label} - ${currentObj.desc}`}
                  className="w-full accent-zinc-100 cursor-pointer h-2 bg-zinc-800 rounded-lg appearance-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-zinc-100 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,255,255,0.3)] hover:[&::-webkit-slider-thumb]:scale-125 [&::-webkit-slider-thumb]:transition-transform"
                  dir="ltr"
                />
        <div className="flex justify-between mt-2 text-[10px] text-zinc-600 px-1" dir="ltr">
          {AUDIO_BITRATES.map((b, i) => (
            <span key={b.value} className={`transition-colors ${i === index ? "text-zinc-300" : ""}`}>|</span>
          ))}
        </div>
      </div>
      <motion.p 
        key={currentObj.desc}
        initial={{ opacity: 0, x: 5 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-xs text-zinc-400 h-4"
      >
        {currentObj.desc}
      </motion.p>
    </div>
  );
});
