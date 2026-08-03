import { memo } from 'react';
import { TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ConversionErrorCardProps {
  engineError?: string | null;
  conversionError?: string | null;
  setConversionError?: (err: string | null) => void;
  handleConvert: () => void;
}

export const ConversionErrorCard = memo(function ConversionErrorCard({
  engineError,
  conversionError,
  setConversionError,
  handleConvert,
}: ConversionErrorCardProps) {
  if (engineError) {
    return (
      <div role="alert" className="space-y-4 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-950/25 to-zinc-900/40 backdrop-blur-2xl shadow-[0_8px_32px_rgba(239,68,68,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)]">
        <div className="flex items-start gap-3 text-right">
          <TriangleAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-right">
            <h4 className="text-sm font-bold text-red-200">خطا در بارگذاری موتور پردازش</h4>
            <p className="text-zinc-300 text-xs leading-relaxed">{engineError}</p>
          </div>
        </div>
        <Button 
          variant="unstyled" 
          onClick={handleConvert} 
          className="w-full py-3.5 rounded-xl bg-gradient-to-br from-red-500/25 to-red-500/10 border border-red-500/30 text-red-200 hover:from-red-500/35 hover:to-red-500/15 hover:text-red-100 active:scale-[0.99] transition-all text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
        >
          تلاش مجدد
        </Button>
      </div>
    );
  }

  if (conversionError) {
    return (
      <div role="alert" className="space-y-4 p-4 sm:p-5 rounded-2xl sm:rounded-3xl border border-red-500/20 bg-gradient-to-br from-red-950/25 to-zinc-900/40 backdrop-blur-2xl shadow-[0_8px_32px_rgba(239,68,68,0.1),inset_0_1px_1px_rgba(255,255,255,0.05)] text-right">
        <div className="flex items-start gap-3 text-right">
          <TriangleAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="space-y-1 text-right">
            <h4 className="text-sm font-bold text-red-200">خطا در پردازش و تبدیل فایل</h4>
            <p className="text-zinc-300 text-xs leading-relaxed">{conversionError}</p>
          </div>
        </div>
        <div className="flex gap-2.5">
          <Button 
            variant="unstyled" 
            onClick={handleConvert} 
            className="flex-1 py-3 rounded-xl bg-gradient-to-br from-red-500/25 to-red-500/10 border border-red-500/30 text-red-200 hover:from-red-500/35 hover:to-red-500/15 hover:text-red-100 active:scale-[0.99] transition-all text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            تلاش مجدد
          </Button>
          {setConversionError && (
            <Button 
              variant="unstyled" 
              onClick={() => setConversionError(null)} 
              className="py-3 px-4 rounded-xl bg-white/[0.02] border border-white/5 text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-200 active:scale-[0.99] transition-all text-xs font-medium flex items-center justify-center cursor-pointer"
            >
              پاکسازی خطا
            </Button>
          )}
        </div>
      </div>
    );
  }

  return null;
});
