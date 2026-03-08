import type { IPlatformAdapter, RewardedResult } from '../adapter';

declare const my: any;

export const myAdapter: IPlatformAdapter = {
  kind: 'my',
  storage: {
    get<T = unknown>(key: string): T | null {
      try {
        const res = my.getStorageSync?.({ key });
        return (res?.data ?? null) as T | null;
      } catch {
        return null;
      }
    },
    set<T = unknown>(key: string, value: T): void {
      my.setStorageSync?.({ key, data: value });
    },
    remove(key: string): void {
      my.removeStorageSync?.({ key });
    },
  },
  ad: {
    async init(_adUnitConfig: Record<string, string>): Promise<void> {
      // TODO: 兼容支付宝激励/横幅广告 API
    },
    async showRewarded(_scene?: string): Promise<RewardedResult> {
      return { completed: false, code: 'TODO_MY_REWARDED' };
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
      // TODO: my.getAuthCode
      return null;
    },
  },
  share: {
    async share(_payload): Promise<boolean> {
      // TODO: my.shareAppMessage
      return false;
    },
  },
};
