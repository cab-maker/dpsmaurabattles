import confetti from 'canvas-confetti';

let confettiInstance: ReturnType<typeof confetti.create> | null = null;

function getConfettiInstance() {
  if (typeof window === 'undefined') return null;
  if (!confettiInstance) {
    confettiInstance = confetti.create(undefined, {
      resize: true,
      useWorker: false,
      disableForReducedMotion: true,
    });
  }
  return confettiInstance;
}

export function firePpvSparks(options: confetti.Options) {
  try {
    const fire = getConfettiInstance();
    fire?.(options);
  } catch {
    // non-fatal VFX fallback
  }
}
