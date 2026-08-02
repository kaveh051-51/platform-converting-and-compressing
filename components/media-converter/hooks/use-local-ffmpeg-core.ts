/**
 * IndexedDB-backed persistence for locally-imported FFmpeg.wasm core files.
 *
 * Allows users to provide their own `ffmpeg-core.js` and `ffmpeg-core.wasm`
 * files so the app never downloads from CDN — preserving the offline-first mandate.
 *
 * Uses raw IndexedDB API (no external dependency).
 */

'use client';

const DB_NAME = 'ffmpeg-local-core';
const DB_VERSION = 1;
const STORE_NAME = 'core-files';

/** Shape of the stored record. */
export interface LocalCoreFiles {
  coreJs: Blob;
  coreWasm: Blob;
}

/**
 * Open (or create) the IndexedDB database.
 * @returns Promise resolving to the IDBDatabase instance
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB is not available in this environment'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
  });
}

/**
 * Retrieve locally-stored FFmpeg core files from IndexedDB.
 * @returns Promise resolving to LocalCoreFiles or null if not stored
 */
export async function getLocalCoreFiles(): Promise<LocalCoreFiles | null> {
  try {
    const db = await openDB();
    return await new Promise<LocalCoreFiles | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getRequest = store.get('files');

      getRequest.onsuccess = () => {
        const result = getRequest.result as LocalCoreFiles | undefined;
        resolve(result ?? null);
      };
      getRequest.onerror = () => reject(getRequest.error);
    });
  } catch {
    return null;
  }
}

/**
 * Persist FFmpeg core files (as Blobs) in IndexedDB.
 * @param coreJs - The ffmpeg-core.js file as a Blob
 * @param coreWasm - The ffmpeg-core.wasm file as a Blob
 */
export async function setLocalCoreFiles(coreJs: Blob, coreWasm: Blob): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put({ coreJs, coreWasm } satisfies LocalCoreFiles, 'files');

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Remove locally-stored FFmpeg core files from IndexedDB.
 * Reverts to CDN-based loading.
 */
export async function clearLocalCoreFiles(): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.delete('files');

      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // IndexedDB might not be available — safe no-op
  }
}
