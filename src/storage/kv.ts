/**
 * Minimal key-value storage abstraction.
 * IndexedDB is preferred; localStorage and an in-memory store are graceful fallbacks.
 * A future optional-sync backend can implement the same interface.
 */

export interface KVAdapter {
  get<T = unknown>(key: string): Promise<T | undefined>;
  set(key: string, value: unknown): Promise<void>;
  delete(key: string): Promise<void>;
}

export type StorageKind = 'indexeddb' | 'localstorage' | 'memory';

export class MemoryKV implements KVAdapter {
  private map = new Map<string, unknown>();

  async get<T = unknown>(key: string): Promise<T | undefined> {
    return this.map.has(key) ? (JSON.parse(JSON.stringify(this.map.get(key))) as T) : undefined;
  }

  async set(key: string, value: unknown): Promise<void> {
    this.map.set(key, JSON.parse(JSON.stringify(value)));
  }

  async delete(key: string): Promise<void> {
    this.map.delete(key);
  }
}

export class LocalStorageKV implements KVAdapter {
  constructor(private prefix = 'project-atlas:') {}

  async get<T = unknown>(key: string): Promise<T | undefined> {
    const raw = window.localStorage.getItem(this.prefix + key);
    if (raw === null) return undefined;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return undefined;
    }
  }

  async set(key: string, value: unknown): Promise<void> {
    window.localStorage.setItem(this.prefix + key, JSON.stringify(value));
  }

  async delete(key: string): Promise<void> {
    window.localStorage.removeItem(this.prefix + key);
  }
}

const DB_NAME = 'project-atlas';
const STORE = 'kv';

export class IndexedDBKV implements KVAdapter {
  private constructor(private db: IDBDatabase) {}

  static open(): Promise<IndexedDBKV> {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('IndexedDB is not available'));
        return;
      }
      let request: IDBOpenDBRequest;
      try {
        request = indexedDB.open(DB_NAME, 1);
      } catch (err) {
        reject(err as Error);
        return;
      }
      const timer = setTimeout(() => reject(new Error('IndexedDB open timed out')), 4000);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      request.onsuccess = () => {
        clearTimeout(timer);
        resolve(new IndexedDBKV(request.result));
      };
      request.onerror = () => {
        clearTimeout(timer);
        reject(request.error ?? new Error('IndexedDB open failed'));
      };
    });
  }

  private tx<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      try {
        const transaction = this.db.transaction(STORE, mode);
        const request = run(transaction.objectStore(STORE));
        request.onsuccess = () => resolve(request.result as T);
        request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'));
      } catch (err) {
        reject(err as Error);
      }
    });
  }

  async get<T = unknown>(key: string): Promise<T | undefined> {
    const value = await this.tx<T | undefined>('readonly', (store) => store.get(key) as IDBRequest<T | undefined>);
    return value === null ? undefined : value;
  }

  async set(key: string, value: unknown): Promise<void> {
    await this.tx('readwrite', (store) => store.put(value, key));
  }

  async delete(key: string): Promise<void> {
    await this.tx('readwrite', (store) => store.delete(key));
  }
}

export async function openKV(): Promise<{ kv: KVAdapter; kind: StorageKind }> {
  if (typeof indexedDB !== 'undefined') {
    try {
      const kv = await IndexedDBKV.open();
      // Probe a round trip; some private modes open the database but reject writes.
      await kv.set('__probe', { ok: true });
      await kv.delete('__probe');
      return { kv, kind: 'indexeddb' };
    } catch {
      // fall through to localStorage
    }
  }
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      const probe = 'project-atlas:__probe';
      window.localStorage.setItem(probe, '1');
      window.localStorage.removeItem(probe);
      return { kv: new LocalStorageKV(), kind: 'localstorage' };
    } catch {
      // fall through to memory
    }
  }
  return { kv: new MemoryKV(), kind: 'memory' };
}
