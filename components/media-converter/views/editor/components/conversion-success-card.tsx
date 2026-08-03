import { memo } from 'react';
import { motion } from 'motion/react';
import { ArrowDownToLine, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDetails } from '../../../core/types';

interface ConversionSuccessCardProps {
  convertedUrl: string | null;
  convertedSize: string | null;
  convertedSizeBytes: number | null;
  activeFile: FileDetails;
  targetFormat: string;
}

export const ConversionSuccessCard = memo(function ConversionSuccessCard({
  convertedUrl,
  convertedSize,
  convertedSizeBytes,
  activeFile,
  targetFormat,
}: ConversionSuccessCardProps) {
  const originalSize = activeFile.file.size;
  const savings = 100 - (convertedSizeBytes ? (convertedSizeBytes / originalSize) * 100 : 0);

  return (
    <div role="alert" className="space-y-3">
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-3 sm:p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-sm flex items-center justify-between gap-4 text-xs sm:text-sm text-right mt-1">
        <div className="flex flex-col gap-0.5 sm:gap-1 text-right">
          <span className="text-zinc-400 text-[10px] sm:text-xs">حجم فایل جدید:</span>
          <span className="text-zinc-100 font-mono font-bold text-sm sm:text-base">{convertedSize}</span>
        </div>
        {savings > 0 ? (
          <div className="flex flex-col items-end gap-0.5 text-right">
            <span className="text-zinc-400 text-[10px] sm:text-xs text-right">میزان فشرده‌سازی:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1 text-sm sm:text-base text-right justify-end">
              <Zap className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400 shrink-0" />
              {savings.toFixed(1)}٪ کاهش حجم!
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-end gap-0.5 text-right">
            <span className="text-zinc-400 text-[10px] sm:text-xs text-right">تغییر کانتینر</span>
            <span className="text-zinc-300 text-xs font-semibold text-right">آماده برای وب و سئو</span>
          </div>
        )}
      </motion.div>

      <motion.a href={convertedUrl || activeFile.url} download={`${activeFile.name.replace(/\.[^/.]+$/, "")}.${targetFormat.toLowerCase()}`} aria-label={`دانلود فایل تبدیل‌شده ${targetFormat}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full flex mt-3 sm:mt-4">
        <Button variant="unstyled" className="w-full py-4 sm:py-5 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-transparent border border-emerald-500/25 text-emerald-400 hover:from-emerald-500/25 hover:via-emerald-500/10 hover:to-transparent hover:border-emerald-500/40 hover:text-emerald-300 hover:scale-[1.01] active:scale-[0.99] transition-all shadow-[0_8px_32px_rgba(16,185,129,0.1),inset_0_1px_1px_rgba(255,255,255,0.03)] backdrop-blur-2xl ring-1 ring-emerald-500/20 hover:ring-emerald-500/40 text-sm sm:text-base font-bold relative overflow-hidden group cursor-pointer flex items-center justify-center">
          <ArrowDownToLine className="w-4 h-4 sm:w-5 sm:h-5 ml-2 text-emerald-400 group-hover:text-emerald-300 transition-colors" /> دانلود فایل ({targetFormat})
        </Button>
      </motion.a>
    </div>
  );
});
