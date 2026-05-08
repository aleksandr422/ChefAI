/**
 * Cross-platform storage abstraction.
 * Web: localStorage. RN port: re-implement with AsyncStorage in storage.native.ts.
 */
export interface Storage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const memoryStore = new Map<string, string>();

const memoryStorage: Storage = {
  getItem: (k) => (memoryStore.has(k) ? (memoryStore.get(k) ?? null) : null),
  setItem: (k, v) => {
    memoryStore.set(k, v);
  },
  removeItem: (k) => {
    memoryStore.delete(k);
  },
};

function getWebStorage(): Storage {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return {
        getItem: (k) => window.localStorage.getItem(k),
        setItem: (k, v) => window.localStorage.setItem(k, v),
        removeItem: (k) => window.localStorage.removeItem(k),
      };
    }
  } catch {
    // private mode / blocked
  }
  return memoryStorage;
}

export const storage: Storage = getWebStorage();
