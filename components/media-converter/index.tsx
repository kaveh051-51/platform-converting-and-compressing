'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, ArrowRight, Settings } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { FFmpegProvider, useFFmpeg } from './hooks/use-ffmpeg';
import { useMediaConversion } from './hooks/use-media-conversion';
import { UploadArea } from './views/upload/upload-area';
import { EditorPanel } from './views/panels/editor-panel';
import { SectionSelection } from './views/panels/section-selection';
import { LocalFFmpegSettings } from './components/local-ffmpeg-settings';

export function MediaConverter() {
  return (
    <FFmpegProvider>
      <MediaConverterContent />
    </FFmpegProvider>
  );
}

function MediaConverterContent() {
  const {
    activeSection, setActiveSection,
    activeFile, targetFormat, setTargetFormat, targetQuality, setTargetQuality,
    isFormatOnly, setIsFormatOnly,
    isConverting, isLoadingEngine, engineError, isDone, convertedUrl, convertedSize, convertedSizeBytes, fileInputRef,
    handleFileSelect, handleDrop, handleConvert, resetState, hardware,
    isValidating, validationError, validationWarning, setValidationError,
    conversionError, setConversionError
  } = useMediaConversion();
  const { coreSource } = useFFmpeg();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const sourceBadgeClass = coreSource === 'local'
    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
    : coreSource === 'cdn'
      ? 'bg-sky-500/10 border-sky-500/20 text-sky-400'
      : 'bg-zinc-500/10 border-zinc-500/20 text-zinc-400';

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center transition-all duration-300 p-2 min-[321px]:p-3 min-[481px]:p-4 sm:p-5 md:p-6 lg:p-8 xl:p-10">
      <div className="w-full transition-all duration-300 max-w-[320px] min-[321px]:max-w-[480px] min-[481px]:max-w-[760px] min-[761px]:max-w-[960px] min-[961px]:max-w-[1200px] min-[1201px]:max-w-[1440px] min-[1601px]:max-w-[1600px]">
        <div className="text-center mb-6 sm:mb-8 md:mb-10 space-y-2 relative">
          <div className="absolute top-0 start-0">
            <button
              onClick={() => setSettingsOpen(true)}
              className="flex items-center gap-1.5 text-[11px] text-zinc-400 hover:text-zinc-100 transition-all bg-white/[0.02] hover:bg-white/[0.08] px-3 py-2 rounded-xl border border-white/5 hover:border-white/10 backdrop-blur-md shadow-sm cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              موتور پردازش
              <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md border text-[10px] font-medium ${sourceBadgeClass}`}>
                {coreSource === 'local' ? 'محلی' : coreSource === 'cdn' ? 'CDN' : '...'}
              </span>
            </button>
          </div>
          <h1 className="text-lg min-[321px]:text-xl min-[481px]:text-2xl min-[761px]:text-3xl min-[1201px]:text-4xl font-bold tracking-tight text-zinc-100 flex items-center justify-center gap-2.5 transition-all duration-300">
            <Cpu className="w-6 h-6 sm:w-8 sm:h-8 text-zinc-400 shrink-0" />
            تبدیل‌گر محلی مدیا
          </h1>
          <p className="text-[11px] min-[481px]:text-xs sm:text-sm text-zinc-500 transition-all duration-300">پردازش ۱۰۰٪ آفلاین در مرورگر شما. هیچ فایلی آپلود نمی‌شود.</p>
        </div>

        <motion.div layout>
          <Card className="bg-gradient-to-br from-zinc-900/60 to-zinc-950/60 border border-white/5 backdrop-blur-2xl shadow-[0_24px_64px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.05)] relative overflow-hidden rounded-3xl">
            <CardContent className="p-3 min-[321px]:p-4 min-[481px]:p-5 sm:p-6 md:p-8 lg:p-10 relative min-h-[400px] flex flex-col items-center justify-center transition-all duration-300">
              <AnimatePresence mode="wait">
                {!activeSection ? (
                  <SectionSelection setActiveSection={setActiveSection} />
                ) : !activeFile ? (
                  <motion.div key="upload-area" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="w-full flex flex-col items-center" dir="rtl">
                    <div className="w-full flex items-center justify-start mb-6">
                      <button
                        onClick={() => setActiveSection(null)}
                        aria-label="بازگشت به انتخاب نوع فایل"
                        className="flex items-center gap-2 text-zinc-400 hover:text-zinc-100 transition-all text-xs bg-white/[0.02] hover:bg-white/[0.08] px-3.5 py-2 rounded-xl border border-white/5 hover:border-white/10 backdrop-blur-md shadow-sm cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />بازگشت
                      </button>
                    </div>
                    <UploadArea 
                      activeSection={activeSection} fileInputRef={fileInputRef} handleDrop={handleDrop} 
                      handleFileSelect={handleFileSelect} isValidating={isValidating}
                      validationError={validationError} setValidationError={setValidationError}
                    />
                  </motion.div>
                ) : (
                  <motion.div key="editor-panel" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="w-full" dir="rtl">
                    <EditorPanel
                      activeFile={activeFile} targetFormat={targetFormat} setTargetFormat={setTargetFormat}
                      targetQuality={targetQuality} setTargetQuality={setTargetQuality} isFormatOnly={isFormatOnly}
                      setIsFormatOnly={setIsFormatOnly} isConverting={isConverting} isLoadingEngine={isLoadingEngine}
                      engineError={engineError} conversionError={conversionError} setConversionError={setConversionError}
                      isDone={isDone} convertedUrl={convertedUrl} convertedSize={convertedSize}
                      convertedSizeBytes={convertedSizeBytes} handleConvert={handleConvert} resetState={resetState}
                      hardware={hardware} validationWarning={validationWarning}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <LocalFFmpegSettings isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
