import { AlertCircle, Loader2 } from 'lucide-react';
import { RefObject } from 'react';

interface UploadPlaceholderProps {
  info: {
    icon: React.ReactNode;
    title: string;
    desc: string;
    accept: string;
    color: string;
  };
  fileInputRef: RefObject<HTMLInputElement | null>;
  handleDrop: (e: React.DragEvent<HTMLDivElement>) => void;
}

export function UploadPlaceholder({ info, fileInputRef, handleDrop }: UploadPlaceholderProps) {
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={info.title}
      className="w-full max-w-md aspect-video border border-dashed focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:outline-none  border-white/10 bg-gradient-to-br from-white/[0.02] to-transparent rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-white/25 hover:from-white/[0.06] hover:to-transparent hover:shadow-[0_12px_40px_rgba(0,0,0,0.4),inset_0_1px_1px_rgba(255,255,255,0.03)] backdrop-blur-xl transition-all duration-500 group mb-6 relative overflow-hidden"
      onClick={() => fileInputRef.current?.click()}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          fileInputRef.current?.click();
        }
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
    >
      <span className="absolute inset-0 pointer-events-none opacity-[0.03] bg-repeat mix-blend-overlay" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")" }} />
      
      <div className={`${info.color} p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300 relative z-10`}>
        {info.icon}
      </div>
      <h3 className="text-zinc-200 font-medium mb-1 relative z-10">{info.title}</h3>
      <p className="text-zinc-500 text-sm relative z-10">{info.desc}</p>
    </div>
  );
}
export function ValidationLoading() {
  return (
    <div role="status" aria-live="polite" className="w-full max-w-md aspect-video border border-zinc-800/80 bg-zinc-900/30 rounded-2xl flex flex-col items-center justify-center p-6 text-center backdrop-blur-md relative overflow-hidden">
      <div className="absolute -top-12 -left-12 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
      <div className="absolute -bottom-12 -right-12 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
      <Loader2 className="w-10 h-10 text-zinc-400 animate-spin mb-4" />
      <h3 className="text-zinc-200 font-medium mb-2">در حال بررسی و صحت‌سنجی ساختار فایل...</h3>
      <p className="text-zinc-500 text-xs leading-relaxed max-w-xs">
        ما در حال اعتبارسنجی یکپارچگی فایل به صورت ۱۰۰٪ محلی در مرورگر شما هستیم.
      </p>
    </div>
  );
}

interface ValidationErrorProps {
  error: string;
  fileInputRef: RefObject<HTMLInputElement | null>;
  setValidationError?: (err: string | null) => void;
}

export function ValidationErrorView({ error, fileInputRef, setValidationError }: ValidationErrorProps) {
  return (
    <div role="alert" className="w-full max-w-md border border-red-950/40 bg-gradient-to-b from-red-950/20 to-red-950/5 rounded-2xl p-6 text-right backdrop-blur-xl relative overflow-hidden shadow-lg shadow-red-950/10">
      <div className="flex items-start gap-4">
        <div className="bg-red-950/30 p-3 rounded-xl border border-red-900/30 shrink-0">
          <AlertCircle className="w-6 h-6 text-red-400" />
        </div>
        <div className="flex-1 space-y-2">
          <h4 className="text-red-200 font-medium">خطا در صحت‌سنجی فایل ورودی</h4>
          <p className="text-zinc-400 text-xs leading-relaxed">
            {error}
          </p>
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 bg-gradient-to-br from-white/[0.04] to-transparent border border-white/10 text-zinc-300 hover:from-white/[0.08] hover:to-white/[0.02] hover:border-white/20 hover:text-zinc-100 rounded-xl transition-all duration-300 text-xs font-medium shadow-[0_4px_16px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.05)] cursor-pointer"
            >
              تلاش مجدد با فایل دیگر
            </button>
            {setValidationError && (
              <button
                type="button"
                onClick={() => setValidationError(null)}
                className="px-4 py-2 bg-gradient-to-br from-red-500/10 to-transparent border border-red-500/20 text-red-400 hover:from-red-500/20 hover:to-transparent hover:border-red-500/30 hover:text-red-300 rounded-xl transition-all duration-300 text-xs font-medium shadow-[0_4px_16px_rgba(239,68,68,0.05),inset_0_1px_1px_rgba(255,255,255,0.05)] cursor-pointer"
              >
                انصراف
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
