'use client';

/**
 * One place for speech playback across the app.
 *
 * Every component used to call `speechSynthesis` with its own copy of the same
 * twenty lines, which meant a silent failure wherever voices had not loaded yet.
 * This module is the single entry point:
 *
 *   speak(text, opts)  - queue an utterance, returns false when no speech engine
 *                        exists so the caller can show the text instead
 *   stopSpeaking()     - cancel anything playing
 *   ttsAvailable()     - whether this browser can speak at all
 *
 * A component that gets `false` must show the text to the learner; sound is never
 * the only way to use an exercise.
 */

export type SpeakOptions = {
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  onEnd?: () => void;
};

function synth(): SpeechSynthesis | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  try {
    return window.speechSynthesis;
  } catch {
    return null;
  }
}

export function ttsAvailable(): boolean {
  return synth() !== null;
}

export function stopSpeaking(): void {
  const s = synth();
  if (!s) return;
  try {
    s.cancel();
  } catch {
    /* ignore */
  }
}

/** Queue `text` for speech. Returns false when the browser cannot speak. */
export function speak(text: string, opts: SpeakOptions = {}): boolean {
  const s = synth();
  const body = text?.trim();
  if (!s || !body) return false;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(body);
    u.lang = opts.lang ?? 'en-GB';
    u.rate = opts.rate ?? 0.9;
    if (opts.pitch !== undefined) u.pitch = opts.pitch;
    if (opts.volume !== undefined) u.volume = opts.volume;
    if (opts.onEnd) u.onend = () => opts.onEnd?.();
    try {
      const want = u.lang.slice(0, 2).toLowerCase();
      const voice = s.getVoices().find((v) => v.lang?.toLowerCase().startsWith(want));
      if (voice) u.voice = voice;
    } catch {
      /* ignore */
    }
    s.speak(u);
    return true;
  } catch {
    return false;
  }
}
