import { memo } from 'react';
import { Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDetails } from '../../core/types';
import { VIDEO_FORMATS, AUDIO_FORMATS, IMAGE_FORMATS } from '../../core/constants';

interface FormatSelectorProps {
  activeFile: FileDetails;
  targetFormat: string;
  setTargetFormat: (f: string) => void;
  isConverting: boolean;
  isDone: boolean;
}

export const FormatSelector = memo(function FormatSelector({
  activeFile,
  targetFormat,
  setTargetFormat,
  isConverting,
  isDone,
}: FormatSelectorProps) {
  const isVideo = activeFile.type === 'video';
  const isImage = activeFile.type === 'image';
  const formats = isVideo ? VIDEO_FORMATS : isImage ? IMAGE_FORMATS : AUDIO_FORMATS;

  return (
    <div className="space-y-2 sm:h-full sm:flex sm:flex-col">
      <label className="text-sm font-medium text-zinc-400 flex items-center gap-2 shrink-0">
        <Settings className="w-4 h-4" aria-hidden="true" />
        فرمت خروجی
      </label>
      <div className="grid grid-cols-2 gap-2 sm:flex-1">
        {formats.map((format) => (
                  <Button
                    key={format.id}
                    variant="unstyled"
                    onClick={() => setTargetFormat(format.id)}
                    disabled={isConverting || isDone}
                    className={`h-auto py-3.5 px-4 flex-col items-start gap-1 rounded-xl transition-all duration-500 relative overflow-hidden border cursor-pointer ${
              targetFormat === format.id
                ? 'bg-gradient-to-br from-white/15 to-white/5 border-white/20 text-white shadow-[0_12px_40px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.25)] backdrop-blur-2xl ring-1 ring-white/15'
                : 'bg-gradient-to-br from-white/[0.02] to-transparent border-white/5 text-zinc-400 hover:text-zinc-200 hover:from-white/[0.08] hover:to-white/[0.02] hover:border-white/10 hover:ring-1 hover:ring-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.05)] backdrop-blur-xl'
            }`}
          >
            <span className="font-bold">{format.label}</span>
            <span className="text-[10px] opacity-70 whitespace-normal text-right">{format.desc}</span>
          </Button>
        ))}
      </div>
    </div>
  );
});
