import { useState } from 'react';
import { motion } from 'motion/react';
import { Dialog } from '@base-ui/react';
import { Shield, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface CookieSettingsModalProps {
  onClose: () => void;
  preferences: boolean;
  setPreferences: (val: boolean) => void;
  analytics: boolean;
  setAnalytics: (val: boolean) => void;
  onSaveCustom: () => void;
  onAcceptAll: () => void;
}

export function CookieSettingsModal({
  onClose,
  preferences,
  setPreferences,
  analytics,
  setAnalytics,
  onSaveCustom,
  onAcceptAll,
}: CookieSettingsModalProps) {
  const [open, setOpen] = useState(true);
  return (
    <Dialog.Root open={open} onOpenChange={(o) => { setOpen(o); if (!o) onClose(); }} modal>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md" />
        <Dialog.Popup className="fixed inset-0 z-50 flex items-center justify-center p-4" dir="rtl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 260 }}
        className="relative w-full max-w-lg rounded-3xl bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.9),inset_0_1px_1px_rgba(255,255,255,0.06)] overflow-hidden p-6 md:p-8"
        dir="rtl"
      >
        <div
          className="absolute inset-0 -z-20 opacity-[0.03] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        <Dialog.Close
          aria-label="بستن"
          className="absolute top-5 left-5 p-1.5 rounded-lg border border-white/5 bg-white/[0.02] hover:bg-white/[0.08] hover:border-white/10 text-zinc-400 hover:text-zinc-100 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </Dialog.Close>

        <div className="space-y-6">
          <div className="space-y-1.5 text-start">
            <Dialog.Title className="text-lg md:text-xl font-bold text-zinc-100 flex items-center gap-2">
              <Shield className="w-5 h-5 text-zinc-400 shrink-0" aria-hidden="true" />
              تنظیمات حریم خصوصی و کوکی‌ها
            </Dialog.Title>
            <Dialog.Description className="text-xs text-zinc-400 leading-relaxed font-normal">
              شما می‌توانید اولویت‌های حریم خصوصی خود را متناسب با نیازتان تنظیم کنید. گزینه‌های انتخابی شما به صورت ایمن روی مرورگر ذخیره خواهند شد.
            </Dialog.Description>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5">
              <div className="space-y-1 text-start">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-zinc-100">کوکی‌های ضروری و سیستمی</span>
                  <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full border border-white/5 font-medium">همیشه فعال</span>
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                  برای ذخیره تصمیم حریم خصوصی شما، حفظ پایداری برنامه، و بارگذاری لایبرری‌های آفلاین تبدیل رسانه الزامی است.
                </p>
              </div>
              <div className="relative shrink-0 flex items-center mt-1">
                <div className="w-10 h-5 bg-zinc-800 rounded-full border border-white/5 opacity-50 flex items-center px-0.5 justify-end">
                  <div className="w-4 h-4 bg-zinc-400 rounded-full" />
                </div>
              </div>
            </div>

            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
              <div className="space-y-1 text-start">
                <span className="text-sm font-semibold text-zinc-100">تنظیمات و ترجیحات مبدل</span>
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                  ذخیره آخرین فرمت‌های انتخابی (مانند MP3 یا MP4)، کیفیت دلخواه صدا و تصویر و مشخصات سرعت پردازنده جهت سهولت در استفاده‌های بعدی.
                </p>
              </div>
              <button
                onClick={() => setPreferences(!preferences)}
                className="relative shrink-0 flex items-center mt-1 cursor-pointer"
                role="switch"
                aria-checked={preferences}
              >
                <div className={cn(
                  "w-10 h-5 rounded-full border border-white/5 transition-colors flex items-center px-0.5",
                  preferences ? "bg-zinc-100" : "bg-zinc-800"
                )}>
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className={cn(
                      "w-4 h-4 rounded-full shadow-md",
                      preferences ? "bg-zinc-950 mr-auto" : "bg-zinc-400 ml-auto"
                    )}
                  />
                </div>
              </button>
            </div>

            <div className="flex items-start justify-between gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors">
              <div className="space-y-1 text-start">
                <span className="text-sm font-semibold text-zinc-100">تحلیل و بهبود عملکرد محلی</span>
                <p className="text-xs text-zinc-500 leading-relaxed font-normal">
                  اندازه‌گیری مدت‌زمان رندر و زمان تبدیل فرمت‌ها به صورت لوکال در مرورگر شما جهت تحلیل سرعت عملکرد برنامه بدون ارتباط با سرور خارجی.
                </p>
              </div>
              <button
                onClick={() => setAnalytics(!analytics)}
                className="relative shrink-0 flex items-center mt-1 cursor-pointer"
                role="switch"
                aria-checked={analytics}
              >
                <div className={cn(
                  "w-10 h-5 rounded-full border border-white/5 transition-colors flex items-center px-0.5",
                  analytics ? "bg-zinc-100" : "bg-zinc-800"
                )}>
                  <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className={cn(
                      "w-4 h-4 rounded-full shadow-md",
                      analytics ? "bg-zinc-950 mr-auto" : "bg-zinc-400 ml-auto"
                    )}
                  />
                </div>
              </button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 pt-2 sm:justify-end border-t border-white/5">
            <Button
              onClick={onSaveCustom}
              className="order-1 sm:order-last w-full sm:w-auto px-5 py-2.5 sm:py-2 rounded-xl bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-xs border border-white/25 shadow-[0_4px_16px_rgba(255,255,255,0.08)] cursor-pointer text-center flex justify-center items-center h-auto"
            >
              ذخیره ترجیحات من
            </Button>

            <button
              onClick={onAcceptAll}
              className="order-2 sm:order-first w-full sm:w-auto px-4 py-2.5 sm:py-2 rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.06] text-xs font-semibold text-zinc-300 hover:text-zinc-100 transition-all cursor-pointer text-center flex justify-center items-center"
            >
              پذیرش همه کوکی‌ها
            </button>
          </div>
        </div>
        </motion.div>
        </Dialog.Popup>
        </Dialog.Portal>
    </Dialog.Root>
  );
}
