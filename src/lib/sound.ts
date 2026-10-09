let ctx: AudioContext | null = null;

function context() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
  }
  return ctx;
}

/** Soft two-tone chime for add-to-cart confirmation. */
export function playAddSound() {
  try {
    const audio = context();
    if (!audio) return;
    if (audio.state === "suspended") void audio.resume();

    const now = audio.currentTime;
    const gain = audio.createGain();
    gain.connect(audio.destination);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    const a = audio.createOscillator();
    a.type = "sine";
    a.frequency.setValueAtTime(880, now);
    a.connect(gain);
    a.start(now);
    a.stop(now + 0.12);

    const b = audio.createOscillator();
    b.type = "sine";
    b.frequency.setValueAtTime(1174.7, now + 0.06);
    b.connect(gain);
    b.start(now + 0.06);
    b.stop(now + 0.22);
  } catch {
    // Ignore autoplay / audio errors.
  }
}
