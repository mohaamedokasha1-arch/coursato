'use client';

/**
 * One place for speech playback across the app.
 *
 * Pre-recorded mp3 clips live in /public/audio and are listed in
 * /audio/manifest.json (hash -> text). When a clip exists for a phrase we play
 * the file; otherwise we fall back to the browser voice; and when neither is
 * possible `speak()` returns false so the caller can show the text instead.
 * Sound is never the only way to use an exercise.
 */

export type SpeakOptions = {
  lang?: string;
  rate?: number;
  pitch?: number;
  volume?: number;
  onEnd?: () => void;
};

let byText: Map<string, string> | null = null;
let loading: Promise<void> | null = null;

function normalize(text: string): string {
  return text.trim().toLowerCase().replace(/\s+/g, ' ');
}

/** Load the clip manifest once per page. Safe to call often. */
export function loadAudioManifest(): Promise<void> {
  if (byText) return Promise.resolve();
  if (loading) return loading;
  loading = fetch('/audio/manifest.json')
    .then((res) => (res.ok ? res.json() : {}))
    .then((data: Record<string, string>) => {
      const map = new Map<string, string>();
      for (const [hash, text] of Object.entries(data)) {
        if (text) map.set(normalize(text), `/audio/${hash}.mp3`);
      }
      byText = map;
    })
    .catch(() => {
      byText = new Map();
    });
  return loading;
}

/** Path of the recorded clip for this phrase, when one exists. */
export function audioSrcFor(text: string): string | undefined {
  if (!byText) {
    void loadAudioManifest();
    return undefined;
  }
  return byText.get(normalize(text));
}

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

function speakWithVoice(text: string, opts: SpeakOptions): boolean {
  const s = synth();
  if (!s) return false;
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(text);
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

/** Play the recorded clip when we have one, else speak, else return false. */
export function speak(text: string, opts: SpeakOptions = {}): boolean {
  const body = text?.trim();
  if (!body) return false;
  const src = audioSrcFor(body);
  if (src) {
    try {
      const audio = new Audio(src);
      if (opts.rate) audio.playbackRate = Math.min(1.5, Math.max(0.6, opts.rate));
      if (opts.volume !== undefined) audio.volume = opts.volume;
      if (opts.onEnd) audio.onended = () => opts.onEnd?.();
      const played = audio.play();
      if (played && typeof played.catch === 'function') {
        played.catch(() => speakWithVoice(body, opts));
      }
      return true;
    } catch {
      return speakWithVoice(body, opts);
    }
  }
  return speakWithVoice(body, opts);
}

if (typeof window !== 'undefined') {
  void loadAudioManifest();
}
