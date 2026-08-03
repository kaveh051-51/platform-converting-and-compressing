import { memo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle } from 'lucide-react';
import { FileDetails } from '../../core/types';
import { FileHeader } from '../editor/file-header';
import { MediaPreview } from '../editor/media-preview';
import { FormatSelector } from '../editor/format-selector';
import { QualitySelector } from '../editor/quality-selector';
import { VideoImageQualitySlider } from '../editor/video-image-quality-slider';
import { AudioBitrateSlider } from '../editor/audio-bitrate-slider';
import { HardwareConfig } from '../editor/hardware-config';
import { ConversionProgress } from '../editor/conversion-progress';

export const EditorPanel = memo(function EditorPanel({
  activeFile, targetFormat, setTargetFormat, targetQuality, setTargetQuality,
  isFormatOnly, setIsFormatOnly, isConverting, isLoadingEngine, engineError = null, isDone,
  convertedUrl, convertedSize, convertedSizeBytes, handleConvert, resetState,
  hardware, validationWarning = null,
  conversionError = null, setConversionError
}: {
  activeFile: FileDetails; targetFormat: string; setTargetFormat: (f: string) => void;
  targetQuality: string; setTargetQuality: (q: string) => void;
  isFormatOnly: boolean; setIsFormatOnly: (f: boolean) => void;
  isConverting: boolean; isLoadingEngine: boolean; engineError?: string | null; isDone: boolean;
  convertedUrl: string | null; convertedSize: string | null; convertedSizeBytes: number | null;
  handleConvert: () => void; resetState: () => void;
  hardware: { mode: 'auto' | 'max' | 'low' | 'manual'; changeMode: (m: 'auto' | 'max' | 'low' | 'manual') => void; manualThreads: number; changeThreads: (t: number) => void; maxConcurrency: number; activeThreads: number; };
  validationWarning?: string | null;
  conversionError?: string | null;
  setConversionError?: (err: string | null) => void;
}) {
  const isVideoOrImage = activeFile.type === 'video' || activeFile.type === 'image';

  return (
    <motion.div key="editor-state" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-8" dir="rtl">
      <FileHeader activeFile={activeFile} isConverting={isConverting} resetState={resetState} />

      {validationWarning && (
        <div role="alert" className="bg-amber-950/20 border border-amber-900/30 rounded-2xl p-4 flex items-start gap-3 text-right text-xs text-amber-300 leading-relaxed shadow-lg shadow-amber-950/5">
          <AlertCircle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
          <p>{validationWarning}</p>
        </div>
      )}

      <MediaPreview activeFile={activeFile} validationWarning={validationWarning} />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormatSelector activeFile={activeFile} targetFormat={targetFormat} setTargetFormat={setTargetFormat} isConverting={isConverting} isDone={isDone} />
        <QualitySelector activeFile={activeFile} isFormatOnly={isFormatOnly} setIsFormatOnly={setIsFormatOnly} isConverting={isConverting} isDone={isDone} />
      </div>

      <AnimatePresence initial={false}>
        {!isFormatOnly && (
          <motion.div
            key="quality-slider-container"
            initial={{ height: 0, opacity: 0, overflow: 'hidden' }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.35, ease: [0.25, 1, 0.5, 1] },
              opacity: { duration: 0.25, ease: 'easeOut' }
            }}
            className="w-full overflow-hidden"
          >
            <div className="pb-1">
              {isVideoOrImage ? (
                <VideoImageQualitySlider targetQuality={targetQuality} setTargetQuality={setTargetQuality} isConverting={isConverting} isDone={isDone} />
              ) : (
                <AudioBitrateSlider targetQuality={targetQuality} setTargetQuality={setTargetQuality} isConverting={isConverting} isDone={isDone} />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <HardwareConfig
        mode={hardware.mode} changeMode={hardware.changeMode} manualThreads={hardware.manualThreads}
        changeThreads={hardware.changeThreads} maxConcurrency={hardware.maxConcurrency}
        activeThreads={hardware.activeThreads} isConverting={isConverting}
      />

      <ConversionProgress
        isConverting={isConverting} isDone={isDone} isLoadingEngine={isLoadingEngine}
        engineError={engineError} conversionError={conversionError} setConversionError={setConversionError}
        convertedUrl={convertedUrl} convertedSize={convertedSize}
        convertedSizeBytes={convertedSizeBytes} activeFile={activeFile} targetFormat={targetFormat}
        handleConvert={handleConvert}
      />
    </motion.div>
  );
});

