import type { IPlatformAdapter, RewardedResult } from '../adapter';

declare const tt: any;

export const ttAdapter: IPlatformAdapter = {
  kind: 'tt',
  storage: {
    get<T = unknown>(key: string): T | null {
      try {
        return (tt.getStorageSync(key) ?? null) as T | null;
      } catch {
        return null;
      }
    },
    set<T = unknown>(key: string, value: T): void {
      tt.setStorageSync(key, value);
    },
    remove(key: string): void {
      tt.removeStorageSync(key);
    },
  },
  ad: {
    async init(_adUnitConfig: Record<string, string>): Promise<void> {
      // TODO: tt.createRewardedVideoAd / tt.createBannerAd
    },
    async showRewarded(_scene?: string): Promise<RewardedResult> {
      return { completed: false, code: 'TODO_TT_REWARDED' };
    },
    showBanner(_scene?: string): void {
      // TODO
    },
    hideBanner(): void {
      // TODO
    },
  },
  auth: {
    async login() {
      // TODO: tt.login
      return null;
    },
  },
  share: {
    async share(_payload): Promise<boolean> {
      // TODO: tt.shareAppMessage
      return false;
    },
  },
};
