import { memo } from 'react';
import { FileAudio, FileImage, FileVideo, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDetails } from '../../core/types';

interface FileHeaderProps {
  activeFile: FileDetails;
  isConverting: boolean;
  resetState: () => void;
}

export const FileHeader = memo(function FileHeader({ activeFile, isConverting, resetState }: FileHeaderProps) {
  const isVideo = activeFile.type === 'video';

  return (
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-4">
        <div className="bg-zinc-800 p-3 rounded-2xl">
          {isVideo ? (
            <FileVideo className="w-8 h-8 text-zinc-300" />
          ) : activeFile.type === 'image' ? (
            <FileImage className="w-8 h-8 text-zinc-300" />
          ) : (
            <FileAudio className="w-8 h-8 text-zinc-300" />
          )}
        </div>
        <div>
          <h2 className="text-zinc-100 font-medium line-clamp-1 break-all" dir="ltr">
            {activeFile.name}
          </h2>
          <p className="text-zinc-500 text-sm mt-1">{activeFile.size}</p>
        </div>
      </div>
      <Button
        variant="unstyled"
        onClick={resetState}
        disabled={isConverting}
        aria-label={isConverting ? undefined : `حذف فایل ${activeFile.name}`}
        className="size-9 rounded-full flex items-center justify-center text-zinc-400 hover:text-zinc-100 bg-white/[0.02] hover:bg-white/[0.08] border border-white/5 hover:border-white/10 transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer"
      >
        <X className="w-4 h-4" aria-hidden="true" />
      </Button>
    </div>
  );
});
