'use client';

import { memo } from 'react';
import { motion } from 'motion/react';
import { Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HardwareMode } from '../../hooks/use-hardware-config';
import { HARDWARE_MODES } from './constants/hardware-modes';

interface HardwareConfigProps {
  mode: HardwareMode;
  changeMode: (m: HardwareMode) => void;
  manualThreads: number;
  changeThreads: (t: number) => void;
  maxConcurrency: number;
  activeThreads: number;
  isConverting: boolean;
}

export const HardwareConfig = memo(function HardwareConfig({
  mode,
  changeMode,
  manualThreads,
  changeThreads,
  maxConcurrency,
  activeThreads,
  isConverting,
}: HardwareConfigProps) {
  return (
    <div className="space-y-4 p-4 sm:p-5 rounded-3xl border border-white/5 bg-gradient-to-br from-black/40 to-zinc-900/40 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.05)]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-zinc-400 shrink-0" />
          <h3 className="text-xs sm:text-sm font-semibold text-zinc-200 whitespace-nowrap overflow-hidden text-ellipsis">مدیریت هوشمند منابع سخت‌افزار</h3>
        </div>
        <div className="px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-mono font-medium bg-black/40 text-zinc-300 flex items-center gap-1 sm:gap-2 border border-white/5 shadow-inner shrink-0">
          <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse shrink-0" />
          <span className="mt-0.5 whitespace-nowrap">{activeThreads} هسته فعال</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {HARDWARE_MODES.map((m) => {
          const Icon = m.icon;
          const active = mode === m.id;
          return (
            <Button
              key={m.id}
              disabled={isConverting}
              onClick={() => changeMode(m.id)}
              variant="unstyled"
              className={`group flex flex-col items-center justify-center p-4 h-auto rounded-2xl border text-center transition-all duration-300 relative overflow-hidden ${
                active
                  ? 'bg-gradient-to-br from-white/10 to-transparent border-white/20 text-white shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_1px_rgba(255,255,255,0.1)]'
                  : 'bg-gradient-to-br from-white/[0.02] to-transparent border-white/5 text-zinc-500 hover:text-zinc-300 hover:from-white/[0.04] hover:to-white/[0.01] hover:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.05)]'
              }`}
            >
              {active && <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50" />}
              <Icon className={`w-5 h-5 mb-2 transition-colors duration-300 ${active ? 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]' : 'text-zinc-500 group-hover:text-zinc-300'}`} />
              <span className={`text-xs font-bold z-10 transition-colors duration-300 ${active ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>{m.label}</span>
            </Button>
          );
        })}
      </div>

      <div className="text-xs text-zinc-400 leading-relaxed min-h-[32px] flex items-center justify-center text-center bg-black/20 p-3 rounded-xl border border-white/5">
        {HARDWARE_MODES.find((m) => m.id === mode)?.desc}
      </div>

      {mode === 'manual' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-3 pt-4 border-t border-white/5"
        >
          <div className="flex justify-between text-xs text-zinc-400">
            <span>تعداد هسته‌ها:</span>
            <span className="font-mono text-zinc-200 bg-black/40 px-2 py-0.5 rounded-md border border-white/5">{manualThreads} از {maxConcurrency}</span>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="1"
              max={maxConcurrency}
              value={manualThreads}
              disabled={isConverting}
              onChange={(e) => changeThreads(parseInt(e.target.value, 10))}
              aria-label="تعداد هسته‌ها"
              aria-valuetext={`${manualThreads} هسته از ${maxConcurrency}`}
              dir="ltr"
              className="w-full h-1.5 bg-black/50 rounded-lg appearance-none cursor-pointer accent-white shadow-inner"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
});
