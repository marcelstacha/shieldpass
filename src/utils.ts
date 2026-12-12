export function getRandomInt(max: number): number {
   return crypto.getRandomValues(new Uint32Array(1))[0] % max;
}

export const LOCK_THRESHOLDS: number[] = [40, 72, 128, 192, 256];
const MAX_LOCKS = LOCK_THRESHOLDS.length;

export function getLockCount(bits: number): number {
   for (let i = 0; i < LOCK_THRESHOLDS.length; i++) {
      const threshold = LOCK_THRESHOLDS[i];
      if (bits < threshold) {
         return i;
      }
   }
   return MAX_LOCKS;
}

export function startGenerateAnimation(
   generate: () => void,
   intervalId: { current: number | undefined },
   animationSteps = 14,
   animationDelay = 40
): void {
   clearInterval(intervalId.current);
   let count = 0;

   intervalId.current = window.setInterval(() => {
      generate();
      count++;
      if (count === animationSteps) clearInterval(intervalId.current);
   }, animationDelay); // 40ms pausen, 14 x = 560ms
}

export function stopGenerateAnimation(intervalId: { current: number | undefined }): void {
   clearInterval(intervalId.current);
}

export async function copyToClipboard(
   text: string,
   setIsCopied: (value: boolean) => void,
   setIsCopyFailed: (value: boolean) => void
): Promise<void> {
   try {
      await navigator.clipboard.writeText(text);
      setIsCopyFailed(false);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1200);
   } catch {
      setIsCopied(false);
      setIsCopyFailed(true);
      setTimeout(() => setIsCopyFailed(false), 1200);
   }
}
