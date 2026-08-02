import { motion } from 'motion/react';
import { Upload, Video, Music, Image as ImageIcon } from 'lucide-react';
import { memo, RefObject, useMemo } from 'react';
import { MediaType } from '../../core/types';
import { ValidationLoading, ValidationErrorView, UploadPlaceholder } from './upload-views';

interface UploadAreaProps {
  activeSection: MediaType | null;
  fileInputRef: RefObject<HTMLInputElement | null>;
  handleDrop: (e: React.DragEvent<HTMLDivElement>) => void;
  handleFileSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isValidating?: boolean;
  validationError?: string | null;
  setValidationError?: (err: string | null) => void;
}

export const UploadArea = memo(function UploadArea({
  activeSection,
  fileInputRef, 
  handleDrop, 
  handleFileSelect,
  isValidating = false,
  validationError = null,
  setValidationError
}: UploadAreaProps) {
  
  const info = useMemo(() => {
    switch (activeSection) {
      case 'video':
        return {
          icon: <Video className="w-8 h-8 text-blue-400" />,
          title: 'انتخاب یا رها کردن فایل ویدیویی',
          desc: 'پشتیبانی از فرمت‌های MP4, WEBM, MKV',
          accept: '.mp4,.webm,.mkv',
          color: 'bg-blue-500/10 text-blue-500'
        };
      case 'audio':
        return {
          icon: <Music className="w-8 h-8 text-purple-400" />,
          title: 'انتخاب یا رها کردن فایل صوتی',
          desc: 'پشتیبانی از فرمت‌های MP3, OGG, FLAC, WAV',
          accept: '.mp3,.ogg,.flac,.wav',
          color: 'bg-purple-500/10 text-purple-500'
        };
      case 'image':
        return {
          icon: <ImageIcon className="w-8 h-8 text-emerald-400" />,
          title: 'انتخاب یا رها کردن فایل تصویری',
          desc: 'پشتیبانی از فرمت‌های PNG, JPG, JPEG, WEBP',
          accept: '.png,.jpg,.jpeg,.webp',
          color: 'bg-emerald-500/10 text-emerald-500'
        };
      default:
        return {
          icon: <Upload className="w-8 h-8 text-zinc-400" />,
          title: 'انتخاب یا رها کردن فایل',
          desc: 'پشتیبانی از انواع فایل‌های مدیا...',
          accept: '.mp4,.webm,.mkv,.mp3,.ogg,.flac,.wav,.png,.jpg,.jpeg,.webp',
          color: 'bg-zinc-800 text-zinc-400'
        };
    }
  }, [activeSection]);

  return (
    <motion.div
      key="upload-state"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center py-4 w-full"
      dir="rtl"
    >
      {isValidating ? (
        <ValidationLoading />
      ) : validationError ? (
        <ValidationErrorView 
          error={validationError} 
          fileInputRef={fileInputRef} 
          setValidationError={setValidationError} 
        />
      ) : (
        <UploadPlaceholder info={info} fileInputRef={fileInputRef} handleDrop={handleDrop} />
      )}

      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileSelect} 
        className="hidden" 
        accept={info.accept}
      />
    </motion.div>
  );
});
