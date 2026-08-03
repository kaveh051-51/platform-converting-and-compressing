'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Dialog } from '@base-ui/react';
import { HardDrive, Cloud, Upload, Trash2, Loader2, CheckCircle2, X, Info } from 'lucide-react';
import { useFFmpeg } from '../hooks/use-ffmpeg';

interface LocalFFmpegSettingsProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LocalFFmpegSettings({ isOpen, onClose }: LocalFFmpegSettingsProps) {
  const { coreSource, importLocalCore, removeLocalCore, isLoadingEngine } = useFFmpeg();
  const coreJsRef = useRef<HTMLInputElement>(null);
  const coreWasmRef = useRef<HTMLInputElement>(null);
  const [coreJsFile, setCoreJsFile] = useState<File | null>(null);
  const [coreWasmFile, setCoreWasmFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isImporting, setIsImporting] = useState(false);

  const validateFiles = useCallback((js: File | null, wasm: File | null): string | null => {
    if (!js) return 'فایل ffmpeg-core.js انتخاب نشده است.';
    if (!wasm) return 'فایل ffmpeg-core.wasm انتخاب نشده است.';
    if (!js.name.endsWith('.js')) return 'فایل اول باید پسوند .js داشته باشد.';
    if (!wasm.name.endsWith('.wasm')) return 'فایل دوم باید پسوند .wasm داشته باشد.';
    return null;
  }, []);

  const handleImport = useCallback(async () => {
    const validationError = validateFiles(coreJsFile, coreWasmFile);
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsImporting(true);
    try {
      await importLocalCore(coreJsFile!, coreWasmFile!);
      setCoreJsFile(null);
      setCoreWasmFile(null);
    } catch {
      setError('خطا در بارگذاری فایل‌های محلی. لطفاً فایل‌های صحیح را مجدداً انتخاب کنید.');
    } finally {
      setIsImporting(false);
    }
  }, [coreJsFile, coreWasmFile, importLocalCore, validateFiles]);

  const handleRemove = useCallback(async () => {
    setError(null);
    setIsImporting(true);
    try {
      await removeLocalCore();
    } catch {
      setError('خطا در حذف فایل‌های محلی.');
    } finally {
      setIsImporting(false);
    }
  }, [removeLocalCore]);

  const sourceBadge = coreSource === 'local' ? {
    icon: HardDrive,
    label: 'محلی',
    color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
  } : coreSource === 'cdn' ? {
    icon: Cloud,
    label: 'CDN (دانلود)',
    color: 'text-sky-400 bg-sky-500/10 border-sky-500/20'
  } : {
    icon: Loader2,
    label: 'در حال بارگذاری...',
    color: 'text-zinc-400 bg-zinc-500/10 border-zinc-500/20'
  };

  const SourceIcon = sourceBadge.icon;

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }} modal>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm" />
        <Dialog.Popup
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          dir="rtl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md bg-gradient-to-br from-zinc-900/90 to-zinc-950/90 border border-white/10 rounded-3xl shadow-[0_24px_64px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <Dialog.Title className="text-sm font-bold text-zinc-100 flex items-center gap-2">
                <HardDrive className="w-4 h-4 text-zinc-400" aria-hidden="true" />
                تنظیمات موتور پردازش
              </Dialog.Title>
              <Dialog.Close
                aria-label="بستن"
                className="p-1.5 rounded-lg hover:bg-white/5 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </Dialog.Close>
            </div>

            <div className="p-5 space-y-5">
              {/* Current source badge */}
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">منبع فعلی:</span>
                <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-medium ${sourceBadge.color}`}>
                  <SourceIcon className={`w-3 h-3 ${coreSource === 'loading' ? 'animate-spin' : ''}`} />
                  {sourceBadge.label}
                </div>
              </div>

              {/* Info box */}
              <div className="bg-sky-950/20 border border-sky-900/30 rounded-xl p-3.5 flex items-start gap-2.5">
                <Info className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-sky-200/80 leading-relaxed text-right">
                  اگر فایل‌های <span className="font-mono text-sky-300">ffmpeg-core.js</span> و <span className="font-mono text-sky-300">ffmpeg-core.wasm</span> را دارید، آن‌ها را وارد کنید تا برنامه دیگر از اینترنت دانلود نزند. این فایل‌ها به‌صورت محلی در مرورگر شما ذخیره می‌شوند.
                </p>
              </div>

              {/* File inputs */}
              <div className="space-y-3">
                {/* Core JS */}
                <div>
                  <label className="text-[11px] text-zinc-500 mb-1.5 block" id="core-js-label">ffmpeg-core.js</label>
                  <button
                    onClick={() => coreJsRef.current?.click()}
                    disabled={isImporting || isLoadingEngine}
                    aria-describedby="core-js-label"
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.05] transition-all text-xs text-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-right"
                  >
                    <Upload className="w-3.5 h-3.5 shrink-0 text-zinc-500" />
                    <span className="truncate flex-1">{coreJsFile ? coreJsFile.name : 'انتخاب فایل .js'}</span>
                    {coreJsFile && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </button>
                  <input
                    ref={coreJsRef}
                    type="file"
                    accept=".js"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setCoreJsFile(file);
                    }}
                  />
                </div>

                {/* Core WASM */}
                <div>
                  <label className="text-[11px] text-zinc-500 mb-1.5 block" id="core-wasm-label">ffmpeg-core.wasm</label>
                  <button
                    onClick={() => coreWasmRef.current?.click()}
                    disabled={isImporting || isLoadingEngine}
                    aria-describedby="core-wasm-label"
                    className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.05] transition-all text-xs text-zinc-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer text-right"
                  >
                    <Upload className="w-3.5 h-3.5 shrink-0 text-zinc-500" />
                    <span className="truncate flex-1">{coreWasmFile ? coreWasmFile.name : 'انتخاب فایل .wasm'}</span>
                    {coreWasmFile && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                  </button>
                  <input
                    ref={coreWasmRef}
                    type="file"
                    accept=".wasm"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) setCoreWasmFile(file);
                    }}
                  />
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div role="alert" className="bg-red-950/20 border border-red-900/30 rounded-xl p-3 text-[11px] text-red-300 text-right">
                  {error}
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2 pt-1">
                {coreSource === 'local' && (
                  <button
                    onClick={handleRemove}
                    disabled={isImporting || isLoadingEngine}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 hover:bg-red-500/15 hover:border-red-500/30 transition-all text-xs text-red-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    حذف و بازگشت به CDN
                  </button>
                )}
                <button
                  onClick={handleImport}
                  disabled={isImporting || isLoadingEngine || (!coreJsFile && !coreWasmFile)}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-white/20 transition-all text-xs font-medium text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isImporting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      در حال بارگذاری...
                    </>
                  ) : (
                    <>
                      <Upload className="w-3.5 h-3.5" />
                      وارد کردن فایل‌ها
                    </>
                  )}
                </button>
              </div>

              {/* Download links */}
              <div className="pt-2 border-t border-white/5">
                <p className="text-[10px] text-zinc-600 text-right leading-relaxed">
                  لینک دانلود فایل‌ها:{' '}
                  <a href="https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.js" target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:text-sky-400 underline">
                    ffmpeg-core.js
                  </a>
                  {' , '}
                  <a href="https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.wasm" target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:text-sky-400 underline">
                    ffmpeg-core.wasm
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
