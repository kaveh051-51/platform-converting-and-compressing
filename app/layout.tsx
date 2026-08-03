import type { Metadata, Viewport } from 'next';
import { Vazirmatn } from 'next/font/google';
import { MotionConfig } from 'motion/react';
import './globals.css';
import { cn } from "@/lib/utils";
import { CustomCursor } from '@/components/custom-cursor';
import { SmoothScrollProvider } from '@/components/smooth-scroll-provider';
import { CookieConsent } from '@/components/cookie-consent';
import { PWARegister } from '@/components/pwa-register';

const vazirmatn = Vazirmatn({
  subsets: ['arabic', 'latin'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'مبدل آفلاین مدیا',
  description: 'ابزار آفلاین برای تبدیل فرمت‌های صدا و تصویر بدون نیاز به سرور',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'مبدل مدیا',
  },
};

// Accessibility deviation (WCAG 1.4.4): user zoom is intentionally disabled to keep the
// FFmpeg WASM / SharedArrayBuffer renderer stable on mobile (no reflow mid-conversion).
// Re-enable only alongside a fixed-size conversion panel verified under a real conversion;
// flags will be removed once that becomes the app's approach. See accessibility-audit-report.md #10.
export const viewport: Viewport = {
  themeColor: '#09090b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="fa" dir="rtl" className={cn("dark", vazirmatn.variable, vazirmatn.className, "font-sans")}>
      <body className={cn(vazirmatn.className, "font-sans bg-zinc-950 text-zinc-100 selection:bg-zinc-800 selection:text-white")} suppressHydrationWarning>
        {/* Disable motion animation for users who request reduced motion (WCAG 2.3.3) */}
        <MotionConfig reducedMotion="user">
          <SmoothScrollProvider>
            <CustomCursor />
            <PWARegister />
            {children}
            <CookieConsent />
          </SmoothScrollProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
