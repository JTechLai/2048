import type { PlatformKind } from './adapter';

declare const wx: any;
declare const my: any;
declare const tt: any;

export function detectPlatform(): PlatformKind {
  if (typeof wx !== 'undefined') return 'wx';
  if (typeof my !== 'undefined') return 'my';
  if (typeof tt !== 'undefined') return 'tt';
  return 'web';
}
