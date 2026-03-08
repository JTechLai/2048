import type { IPlatformAdapter, RewardedResult } from '../adapter';

declare const wx: any;

export const wxAdapter: IPlatformAdapter = {
  kind: 'wx',
  storage: {
    get<T = unknown>(key: string): T | null {
      try {
        const value = wx.getStorageSync(key);
        return (value ?? null) as T | null;
      } catch {
        return null;
      }
    },
    set<T = unknown>(key: string, value: T): void {
      wx.setStorageSync(key, value);
    },
    remove(key: string): void {
      wx.removeStorageSync(key);
    },
  },
  ad: {
    async init(_adUnitConfig: Record<string, string>): Promise<void> {
      // TODO: createRewardedVideoAd / createBannerAd
    },
    async showRewarded(_scene?: string): Promise<RewardedResult> {
      // TODO: 接入微信激励广告完整回调
      return { completed: false, code: 'TODO_WX_REWARDED' };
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
      // TODO: wx.login
      return null;
    },
  },
  share: {
    async share(_payload): Promise<boolean> {
      // TODO: wx.shareAppMessage
      return false;
    },
  },
};
