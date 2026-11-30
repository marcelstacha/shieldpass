export const LOCK_THRESHOLDS: number[] = [40, 72, 128, 192, 256];

export function randomInt(max: number): number {
   return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}

export function getLockCount(bits: number): number {
   if (bits >= 256) return 5;
   if (bits >= 192) return 4;
   if (bits >= 128) return 3;
   if (bits >= 72) return 2;
   if (bits >= 40) return 1;
   return 0;
}
