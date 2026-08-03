import { motion } from 'motion/react';
import { Video, Music, Image as ImageIcon } from 'lucide-react';
import { MediaType } from '../../core/types';

interface SectionSelectionProps {
  setActiveSection: (s: MediaType) => void;
}

export function SectionSelection({ setActiveSection }: SectionSelectionProps) {
  return (
    <motion.div
      key="section-selection"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="w-full"
      dir="rtl"
    >
      <h2 className="text-lg sm:text-xl text-center text-zinc-200 font-medium mb-6 sm:mb-8">نوع فایلی که می‌خواهید تبدیل کنید را انتخاب کنید</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setActiveSection('video')}
          className="group flex flex-col items-center justify-center p-5 sm:p-8 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5 rounded-2xl transition-all duration-500 relative overflow-hidden backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.05)] hover:from-white/[0.08] hover:to-white/[0.02] hover:border-white/10 hover:ring-1 hover:ring-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.1)] cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Video className="w-10 h-10 sm:w-12 sm:h-12 text-zinc-500 group-hover:text-zinc-200 group-hover:scale-110 transition-all duration-300 mb-3 sm:mb-4 relative z-10" aria-hidden="true" />
          <span className="text-sm sm:text-base text-zinc-400 group-hover:text-zinc-200 font-medium transition-colors duration-300 relative z-10">تبدیل ویدیو</span>
        </button>
        
        <button
          onClick={() => setActiveSection('audio')}
          className="group flex flex-col items-center justify-center p-5 sm:p-8 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5 rounded-2xl transition-all duration-500 relative overflow-hidden backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.05)] hover:from-white/[0.08] hover:to-white/[0.02] hover:border-white/10 hover:ring-1 hover:ring-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.1)] cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <Music className="w-10 h-10 sm:w-12 sm:h-12 text-zinc-500 group-hover:text-zinc-200 group-hover:scale-110 transition-all duration-300 mb-3 sm:mb-4 relative z-10" aria-hidden="true" />
          <span className="text-sm sm:text-base text-zinc-400 group-hover:text-zinc-200 font-medium transition-colors duration-300 relative z-10">تبدیل صدا</span>
        </button>
        
        <button
          onClick={() => setActiveSection('image')}
          className="group flex flex-col items-center justify-center p-5 sm:p-8 bg-gradient-to-br from-white/[0.02] to-transparent border border-white/5 rounded-2xl transition-all duration-500 relative overflow-hidden backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.25),inset_0_1px_1px_rgba(255,255,255,0.05)] hover:from-white/[0.08] hover:to-white/[0.02] hover:border-white/10 hover:ring-1 hover:ring-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_1px_rgba(255,255,255,0.1)] cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <ImageIcon className="w-10 h-10 sm:w-12 sm:h-12 text-zinc-500 group-hover:text-zinc-200 group-hover:scale-110 transition-all duration-300 mb-3 sm:mb-4 relative z-10" aria-hidden="true" />
          <span className="text-sm sm:text-base text-zinc-400 group-hover:text-zinc-200 font-medium transition-colors duration-300 relative z-10">تبدیل تصویر</span>
        </button>
      </div>
    </motion.div>
  );
}
