import { memo } from 'react';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { FileDetails } from '../../core/types';
import { motion } from 'motion/react';

export const QualitySelector = memo(function QualitySelector({
  activeFile, isFormatOnly, setIsFormatOnly, isConverting, isDone,
}: {
  activeFile: FileDetails;
  isFormatOnly: boolean;
  setIsFormatOnly: (f: boolean) => void;
  isConverting: boolean;
  isDone: boolean;
}) {
  return (
    <div className="space-y-2 sm:h-full sm:flex sm:flex-col">
      <div className="flex items-center justify-between shrink-0">
        <label className="text-sm font-medium text-zinc-400">نوع پردازش</label>
      </div>

      <Button
        type="button"
        variant="unstyled"
        onClick={() => setIsFormatOnly(!isFormatOnly)}
        disabled={isConverting || isDone}
        className={`w-full justify-start h-auto flex-col items-start p-4 rounded-xl transition-all duration-500 relative overflow-hidden border cursor-pointer sm:flex-1 sm:flex sm:flex-col ${
          isFormatOnly
            ? 'bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-transparent border-emerald-500/30 text-emerald-50 shadow-[0_12px_40px_rgba(16,185,129,0.1),inset_0_1px_1px_rgba(255,255,255,0.15)] backdrop-blur-2xl ring-1 ring-emerald-500/30'
            : 'bg-gradient-to-br from-white/[0.02] to-transparent border-white/5 text-zinc-400 hover:text-zinc-200 hover:from-white/[0.08] hover:to-white/[0.02] hover:border-white/10 hover:ring-1 hover:ring-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-xl'
        }`}
      >
        <div className="flex items-start justify-between w-full mb-2 gap-4">
          <span className="font-medium flex items-start gap-2 text-right">
            <Zap className={`w-4 h-4 shrink-0 mt-0.5 ${isFormatOnly ? "text-emerald-400 fill-emerald-400/20" : "text-zinc-500 opacity-50"}`} aria-hidden="true" />
            <span className="whitespace-normal leading-snug font-bold">تغییر فرمت فایل بدون افت کیفیت اصلی</span>
          </span>
          <div className={`relative mt-1 inline-flex h-5 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ease-in-out ${isFormatOnly ? 'bg-emerald-500' : 'bg-zinc-800'}`}>
            <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition duration-200 ease-in-out ${isFormatOnly ? '-translate-x-2' : 'translate-x-2'}`} />
          </div>
        </div>
        <p className={`text-[11px] text-right whitespace-normal leading-relaxed ${isFormatOnly ? 'mb-2 text-emerald-100/70' : 'text-zinc-500'}`}>
          تا حداکثر توان سعی میکند کیفیت فایل ورودی را ثابت نگه دارد و فرمت فایل را عوض کند.
        </p>
        
        <motion.div initial={false} animate={{ height: isFormatOnly ? 'auto' : 0, opacity: isFormatOnly ? 1 : 0 }} className="w-full overflow-hidden sm:mt-auto">
          <div className="bg-black/20 rounded-lg p-2.5 border border-white/5 mt-2">
            <div className="grid grid-cols-2 gap-2 text-[10px] text-center">
              <div className="flex flex-col gap-0.5"><span className="text-emerald-200/50">کیفیت خروجی</span><span className="text-emerald-100 font-semibold">حداکثر کیفیت ممکن</span></div>
              <div className="flex flex-col gap-0.5 border-r border-white/5"><span className="text-emerald-200/50">تغییرات تصویر/صدا</span><span className="text-emerald-400 font-semibold">بدون تغییر ساختاری</span></div>
            </div>
          </div>
        </motion.div>
      </Button>
    </div>
  );
});

