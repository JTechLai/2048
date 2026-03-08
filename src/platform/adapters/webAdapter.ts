import type { IPlatformAdapter, RewardedResult } from '../adapter';

const memory = new Map<string, string>();

export const webAdapter: IPlatformAdapter = {
  kind: 'web',
  storage: {
    get<T = unknown>(key: string): T | null {
      const raw = memory.get(key);
      return raw ? (JSON.parse(raw) as T) : null;
    },
    set<T = unknown>(key: string, value: T): void {
      memory.set(key, JSON.stringify(value));
    },
    remove(key: string): void {
      memory.delete(key);
    },
  },
  ad: {
    async init(): Promise<void> {},
    async showRewarded(): Promise<RewardedResult> {
      return { completed: false, code: 'WEB_NO_AD' };
    },
    showBanner(): void {},
    hideBanner(): void {},
  },
  auth: {
    async login() {
      return null;
    },
  },
  share: {
    async share(): Promise<boolean> {
      return false;
    },
  },
};
