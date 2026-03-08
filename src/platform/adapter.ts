export type PlatformKind = 'wx' | 'my' | 'tt' | 'web';

export interface RewardedResult {
  completed: boolean;
  code?: string;
  message?: string;
}

export interface IStorageAdapter {
  get<T = unknown>(key: string): T | null;
  set<T = unknown>(key: string, value: T): void;
  remove(key: string): void;
}

export interface IAdAdapter {
  init(adUnitConfig: Record<string, string>): Promise<void>;
  showRewarded(scene?: string): Promise<RewardedResult>;
  showBanner(scene?: string): void;
  hideBanner(): void;
}

export interface IAuthAdapter {
  login(): Promise<{ code?: string; token?: string } | null>;
}

export interface IShareAdapter {
  share(payload: { title: string; imageUrl?: string; query?: string }): Promise<boolean>;
}

export interface IPlatformAdapter {
  kind: PlatformKind;
  storage: IStorageAdapter;
  ad: IAdAdapter;
  auth: IAuthAdapter;
  share: IShareAdapter;
}
