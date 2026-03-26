
// IndexedDB Utility for Xer Avatar Cache & Data Persistence
const DB_NAME = 'XerAssetDB';
const DB_VERSION = 2; // Upgraded version to support leaderboards
const STORE_AVATARS = 'avatars';
const STORE_LEADERBOARDS = 'leaderboards';

interface AvatarRecord {
  url: string;
  blob: Blob;
  timestamp: number;
}

interface LeaderboardRecord {
  gameTypeId: number;
  data: any[]; // Raw API data
  timestamp: number;
}

export const dbUtils = {
  db: null as IDBDatabase | null,

  async open(): Promise<IDBDatabase> {
    if (this.db) return this.db;

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        
        // Create Avatars Store
        if (!db.objectStoreNames.contains(STORE_AVATARS)) {
          db.createObjectStore(STORE_AVATARS, { keyPath: 'url' });
        }

        // Create Leaderboards Store (New in v2)
        if (!db.objectStoreNames.contains(STORE_LEADERBOARDS)) {
          db.createObjectStore(STORE_LEADERBOARDS, { keyPath: 'gameTypeId' });
        }
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB open failed', event);
        reject('IndexedDB open failed');
      };
    });
  },

  // --- Image Handling ---

  async getImage(url: string): Promise<Blob | null> {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_AVATARS], 'readonly');
      const store = transaction.objectStore(STORE_AVATARS);
      const request = store.get(url);

      request.onsuccess = () => {
        const record = request.result as AvatarRecord;
        resolve(record ? record.blob : null);
      };

      request.onerror = () => reject(request.error);
    });
  },

  async saveImage(url: string, blob: Blob): Promise<void> {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_AVATARS], 'readwrite');
      const store = transaction.objectStore(STORE_AVATARS);
      const record: AvatarRecord = {
        url,
        blob,
        timestamp: Date.now()
      };
      const request = store.put(record);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  async deleteImage(url: string): Promise<void> {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_AVATARS], 'readwrite');
      const store = transaction.objectStore(STORE_AVATARS);
      const request = store.delete(url);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  // --- Leaderboard Data Handling ---

  async getLeaderboard(gameTypeId: number): Promise<any[] | null> {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_LEADERBOARDS], 'readonly');
      const store = transaction.objectStore(STORE_LEADERBOARDS);
      const request = store.get(gameTypeId);

      request.onsuccess = () => {
        const record = request.result as LeaderboardRecord;
        // Optional: Check timestamp for expiry (e.g., 5 minutes)
        // For now, we return data if it exists, caller decides to refresh
        resolve(record ? record.data : null);
      };

      request.onerror = () => reject(request.error);
    });
  },

  async saveLeaderboard(gameTypeId: number, data: any[]): Promise<void> {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction([STORE_LEADERBOARDS], 'readwrite');
      const store = transaction.objectStore(STORE_LEADERBOARDS);
      const record: LeaderboardRecord = {
        gameTypeId,
        data,
        timestamp: Date.now()
      };
      const request = store.put(record);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  async clearCache(): Promise<void> {
    const db = await this.open();
    return new Promise((resolve, reject) => {
        // Clear all stores
        const transaction = db.transaction([STORE_AVATARS, STORE_LEADERBOARDS], 'readwrite');
        
        transaction.objectStore(STORE_AVATARS).clear();
        transaction.objectStore(STORE_LEADERBOARDS).clear();
        
        transaction.oncomplete = () => resolve();
        transaction.onerror = () => reject(transaction.error);
    });
  }
};
