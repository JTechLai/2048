import type { IPlatformAdapter, PlatformKind } from './adapter';
import { detectPlatform } from './runtime';
import { webAdapter } from './adapters/webAdapter';
import { wxAdapter } from './adapters/wxAdapter';
import { myAdapter } from './adapters/myAdapter';
import { ttAdapter } from './adapters/ttAdapter';

const adapterMap: Record<PlatformKind, IPlatformAdapter> = {
  web: webAdapter,
  wx: wxAdapter,
  my: myAdapter,
  tt: ttAdapter,
};

export function getPlatformAdapter(kind: PlatformKind = detectPlatform()): IPlatformAdapter {
  return adapterMap[kind] ?? webAdapter;
}

export * from './adapter';
export * from './runtime';
