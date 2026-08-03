import { memo } from 'react';
import { motion } from 'motion/react';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress, ProgressTrack, ProgressIndicator } from '@/components/ui/progress';
import { FileDetails } from '../../core/types';
import { useFFmpegProgress } from '../../hooks/use-ffmpeg';
import { ConversionErrorCard } from './components/conversion-error-card';
import { ConversionSuccessCard } from './components/conversion-success-card';

export const ConversionProgress = memo(function ConversionProgress({
  isConverting, isDone, isLoadingEngine, engineError = null, conversionError = null, setConversionError, convertedUrl,
  convertedSize, convertedSizeBytes, activeFile, targetFormat, handleConvert,
}: {
  isConverting: boolean; isDone: boolean; isLoadingEngine: boolean; engineError?: string | null; conversionError?: string | null; setConversionError?: (err: string | null) => void;
  convertedUrl: string | null; convertedSize: string | null; convertedSizeBytes: number | null;
  activeFile: FileDetails; targetFormat: string; handleConvert: () => void;
}) {
  const progress = useFFmpegProgress();
  const originalSize = activeFile.file.size;

  return (
    <div className="pt-4 border-t border-white/5">
      {engineError || conversionError ? (
        <ConversionErrorCard
          engineError={engineError}
          conversionError={conversionError}
          setConversionError={setConversionError}
          handleConvert={handleConvert}
        />
      ) : isConverting || isDone ? (
        <div aria-busy={isConverting && !isDone} className="space-y-4 sm:space-y-5 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-white/5 bg-gradient-to-br from-black/40 to-zinc-900/40 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.05)]">
          <div role="status" aria-live="polite" className="flex items-center justify-between gap-3 text-xs sm:text-sm">
            <span className="text-zinc-400 flex items-center gap-1.5 text-right min-w-0">
              {!isDone && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)] shrink-0" />}
              <span className="leading-relaxed truncate">
                {isDone ? 'آماده دانلود!' : isLoadingEngine ? 'در حال دریافت هسته پردازش...' : 'در حال پردازش آفلاین روی مرورگر شما...'}
              </span>
            </span>
            <span className="text-white font-bold font-mono bg-black/40 px-2 py-0.5 rounded-md border border-white/5 shadow-inner text-xs sm:text-sm shrink-0">{Math.round(Math.min(progress, 100))}%</span>
          </div>
          <Progress value={isLoadingEngine ? 0 : progress} className="w-full h-2.5">
            <ProgressTrack className="h-full bg-black/60 border border-white/5 shadow-inner overflow-hidden rounded-full">
              <ProgressIndicator className={`h-full bg-gradient-to-r from-emerald-500 to-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.6)] rounded-full transition-all duration-300 ease-out ${isLoadingEngine ? 'animate-pulse' : ''}`} />
            </ProgressTrack>
          </Progress>

          {isConverting && !isDone && originalSize > 15 * 1024 * 1024 && (
            <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="p-3 sm:p-3.5 rounded-xl border border-amber-500/15 bg-amber-500/5 text-amber-200 text-[11px] sm:text-xs leading-relaxed text-right space-y-1">
              <div className="font-bold text-amber-100 flex items-center gap-1.5"><TriangleAlert className="w-4 h-4 text-amber-500" /><span>نکته مهم برای فایل‌های بزرگ:</span></div>
              <p className="text-zinc-300">پردازش فایل سنگین شما (<span className="font-mono">{Math.round(originalSize / 1024 / 1024)}MB</span>) کاملاً درون مرورگر دستگاه انجام می‌شود. در دستگاه‌های موبایل (به خصوص پردازنده‌هایی نظیر Galaxy Note 8)، به علت محدودیت‌های حافظه مرورگر و نبود شتاب‌دهنده گرافیکی اختصاصی در محیط WebAssembly، فرآیند تبدیل فشرده زمان‌بر خواهد بود که این موضوع <strong>کاملاً طبیعی</strong> است. برای پردازش‌های سنگین، مرورگرهای دسکتاپ سرعت بسیار بالاتری دارند.</p>
            </motion.div>
          )}

          {isDone && (
            <ConversionSuccessCard
              convertedUrl={convertedUrl}
              convertedSize={convertedSize}
              convertedSizeBytes={convertedSizeBytes}
              activeFile={activeFile}
              targetFormat={targetFormat}
            />
          )}
        </div>
      ) : (
        <Button variant="unstyled" onClick={handleConvert} className="w-full py-5 sm:py-6 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 text-white hover:bg-white/10 hover:border-white/30 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.2)] text-base sm:text-lg font-bold backdrop-blur-md relative overflow-hidden group cursor-pointer">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
          شروع پردازش آفلاین
        </Button>
      )}
    </div>
  );
});
