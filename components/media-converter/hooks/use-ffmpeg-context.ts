import React, { useState, useRef, useEffect, createContext, ReactNode, createElement, useCallback, useMemo } from 'react';
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { toBlobURL } from '@ffmpeg/util';
import { progressListeners } from './use-ffmpeg-progress';
import { getLocalCoreFiles, setLocalCoreFiles, clearLocalCoreFiles } from './use-local-ffmpeg-core';

/** Source of the FFmpeg core currently loaded. */
export type CoreSource = 'local' | 'cdn' | 'loading';

export interface FFmpegContextType {
  isLoadingEngine: boolean;
  engineError: string | null;
  setEngineError: (err: string | null) => void;
  loadFFmpeg: (background?: boolean) => Promise<FFmpeg>;
  ffmpegRef: React.MutableRefObject<FFmpeg | null>;
  /** Current core source — 'local' if user-provided files are loaded, 'cdn' otherwise. */
  coreSource: CoreSource;
  /** Import local FFmpeg core files (persists to IndexedDB, triggers reload). */
  importLocalCore: (coreJs: File, coreWasm: File) => Promise<void>;
  /** Remove local core files and revert to CDN. */
  removeLocalCore: () => Promise<void>;
}

export const FFmpegContext = createContext<FFmpegContextType | null>(null);

/**
 * Context Provider to share a singleton FFmpeg core engine instance and states across components.
 */
export function FFmpegProvider({ children }: { children: ReactNode }) {
  const [isLoadingEngine, setIsLoadingEngine] = useState(false);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [coreSource, setCoreSource] = useState<CoreSource>('loading');
  const ffmpegRef = useRef<FFmpeg | null>(null);
  const loadPromiseRef = useRef<Promise<FFmpeg> | null>(null);

  const loadFFmpeg = useCallback(async (background = false) => {
    if (ffmpegRef.current && ffmpegRef.current.loaded) {
      return ffmpegRef.current;
    }
    
    if (loadPromiseRef.current) {
      if (!background) setIsLoadingEngine(true);
      try {
        const instance = await loadPromiseRef.current;
        setIsLoadingEngine(false);
        return instance;
      } catch (error) {
        setIsLoadingEngine(false);
        throw error;
      }
    }
    
    if (!background) setIsLoadingEngine(true);
    setEngineError(null);
    const ffmpeg = new FFmpeg();
    ffmpegRef.current = ffmpeg;
    
    ffmpeg.on('progress', ({ progress: prog }) => {
      const roundedVal = Math.round(prog * 100);
      progressListeners.forEach(listener => {
        try { listener(roundedVal); } catch (e) { console.error(e); }
      });
    });

    ffmpeg.on('log', ({ message }) => {
      console.log('FFmpeg Log:', message);
    });

    const baseURL = 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd';
    
    const fetchWithCache = async (url: string, mimeType: string) => {
      try {
        const cache = await caches.open('ffmpeg-core-cache-v3');
        let response = await cache.match(url);
        if (!response) {
          response = await fetch(url, { cache: 'force-cache' });
          if (response.ok) {
            await cache.put(url, response.clone());
          }
        }
        const blob = await response.blob();
        const newBlob = new Blob([blob], { type: mimeType });
        return URL.createObjectURL(newBlob);
      } catch (error) {
        console.warn('Cache API failed, falling back to network fetch', error);
        return await toBlobURL(url, mimeType);
      }
    };

    loadPromiseRef.current = (async () => {
      let coreURL: string | null = null;
      let wasmURL: string | null = null;
      try {
        // 1. Check for locally-imported core files first (offline-first)
        const localFiles = await getLocalCoreFiles();
        if (localFiles) {
          coreURL = URL.createObjectURL(new Blob([localFiles.coreJs], { type: 'text/javascript' }));
          wasmURL = URL.createObjectURL(new Blob([localFiles.coreWasm], { type: 'application/wasm' }));
          setCoreSource('local');
        } else {
          // 2. Fall back to CDN
          [coreURL, wasmURL] = await Promise.all([
            fetchWithCache(`${baseURL}/ffmpeg-core.js`, 'text/javascript'),
            fetchWithCache(`${baseURL}/ffmpeg-core.wasm`, 'application/wasm')
          ]);
          setCoreSource('cdn');
        }
        // ffmpeg.load can hang forever when the provided core files are corrupt or
        // incompatible (wrong @ffmpeg version / no SharedArrayBuffer). Race it against
        // a timeout so the caller always settles and the UI never sticks on loading.
        const LOAD_TIMEOUT_MS = 30_000;
        await Promise.race([
          ffmpeg.load({ coreURL, wasmURL }),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('FFmpeg core load timed out')), LOAD_TIMEOUT_MS)
          ),
        ]);
        return ffmpeg;
      } catch (e) {
        console.error("Failed to load FFmpeg", e);
        loadPromiseRef.current = null;
        setCoreSource('loading');
        setEngineError("خطا در دانلود یا بارگذاری موتور پردازش. لطفا اتصال اینترنت خود را بررسی کنید یا فایل‌های محلی موتور پردازش را وارد کنید.");
        throw e;
      } finally {
        if (coreURL) {
          try { URL.revokeObjectURL(coreURL); } catch (e) { console.warn("Failed to revoke coreURL", e); }
        }
        if (wasmURL) {
          try { URL.revokeObjectURL(wasmURL); } catch (e) { console.warn("Failed to revoke wasmURL", e); }
        }
      }
    })();

    try {
      const loadedFFmpeg = await loadPromiseRef.current;
      if (!background) setIsLoadingEngine(false);
      return loadedFFmpeg;
    } catch (err) {
      if (!background) setIsLoadingEngine(false);
      throw err;
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadFFmpeg(true).catch(console.error);
  }, [loadFFmpeg]);

  /**
   * Import local FFmpeg core files: persist to IndexedDB, then reload engine.
   * @param coreJs - The ffmpeg-core.js File object
   * @param coreWasm - The ffmpeg-core.wasm File object
   */
  const importLocalCore = useCallback(async (coreJs: File, coreWasm: File) => {
    await setLocalCoreFiles(coreJs, coreWasm);
    // Reset engine state so next load picks up new local files
    ffmpegRef.current = null;
    loadPromiseRef.current = null;
    setEngineError(null);
    await loadFFmpeg(false);
  }, [loadFFmpeg]);

  /**
   * Remove local core files from IndexedDB and revert to CDN.
   */
  const removeLocalCore = useCallback(async () => {
    await clearLocalCoreFiles();
    ffmpegRef.current = null;
    loadPromiseRef.current = null;
    setCoreSource('loading');
    setEngineError(null);
    await loadFFmpeg(false);
  }, [loadFFmpeg]);

  const contextValue = useMemo(() => ({
    isLoadingEngine,
    engineError,
    setEngineError,
    loadFFmpeg,
    ffmpegRef,
    coreSource,
    importLocalCore,
    removeLocalCore,
  }), [isLoadingEngine, engineError, loadFFmpeg, coreSource, importLocalCore, removeLocalCore]);

  // eslint-disable-next-line react-hooks/refs
  return createElement(FFmpegContext.Provider, {
    value: contextValue
  }, children);
}
