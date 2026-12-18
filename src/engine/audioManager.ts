import { DialogueLine, Language } from '../types/game';
import { resolvePublicAssetPath } from './assetPath';

/**
 * Modular voice recording manifest.
 * Additional manually recorded lines can be registered here by dialogue ID
 * without modifying the narrative engine or UI components.
 */
export const VOICE_RECORDING_MANIFEST: Record<
  string,
  { en?: string; de?: string }
> = {
  // Example mapping when manual studio files are placed in /public/audio/:
  // opening_memory_anna: {
  //   en: '/audio/en/opening_memory_anna.mp3',
  //   de: '/audio/de/opening_memory_anna.mp3',
  // },
};

export type AudioPlaybackStatus = 'idle' | 'loading' | 'playing' | 'unavailable';

class VoiceAudioManager {
  private audioEl: HTMLAudioElement | null = null;
  private availabilityCache = new Map<string, boolean>();
  private currentLineId: string | null = null;
  private listeners = new Set<() => void>();
  private volume = 0.85;
  private enabled = true;

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((fn) => fn());
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
    this.notify();
  }

  public setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.audioEl) {
      this.audioEl.volume = this.volume;
    }
  }

  /**
   * Resolves the audio file URL for a dialogue line and language,
   * checking both the line's inline audio object and the modular manifest.
   */
  public resolveAudioSrc(line: DialogueLine, language: Language): string | null {
    const manifestEntry = VOICE_RECORDING_MANIFEST[line.id];
    const src = line.audio?.[language] ?? manifestEntry?.[language];
    return src && src.trim().length > 0 ? resolvePublicAssetPath(src) : null;
  }

  /**
   * Probes whether a configured audio recording actually exists and is playable.
   * Returns false gracefully if no file is present yet.
   */
  public async checkAvailability(src: string): Promise<boolean> {
    if (this.availabilityCache.has(src)) {
      return this.availabilityCache.get(src)!;
    }

    try {
      const response = await fetch(src, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') ?? '';
      const ok =
        response.ok &&
        (contentType.startsWith('audio/') ||
          contentType === 'application/octet-stream' ||
          src.endsWith('.mp3') ||
          src.endsWith('.ogg') ||
          src.endsWith('.wav'));
      // Guard against Vite SPA fallback returning text/html 200 for missing files
      const isHtmlFallback = contentType.includes('text/html');
      const available = ok && !isHtmlFallback;
      this.availabilityCache.set(src, available);
      return available;
    } catch {
      this.availabilityCache.set(src, false);
      return false;
    }
  }

  public getCurrentPlayingId(): string | null {
    return this.currentLineId;
  }

  public async play(line: DialogueLine, language: Language): Promise<boolean> {
    if (!this.enabled) return false;

    const src = this.resolveAudioSrc(line, language);
    if (!src) return false;

    const available = await this.checkAvailability(src);
    if (!available) return false;

    this.stop();

    return new Promise<boolean>((resolve) => {
      const audio = new Audio(src);
      audio.volume = this.volume;
      this.audioEl = audio;
      this.currentLineId = line.id;
      this.notify();

      audio.onended = () => {
        if (this.audioEl === audio) {
          this.currentLineId = null;
          this.audioEl = null;
          this.notify();
        }
        resolve(true);
      };

      audio.onerror = () => {
        this.availabilityCache.set(src, false);
        if (this.audioEl === audio) {
          this.currentLineId = null;
          this.audioEl = null;
          this.notify();
        }
        resolve(false);
      };

      audio.play().catch(() => {
        if (this.audioEl === audio) {
          this.currentLineId = null;
          this.audioEl = null;
          this.notify();
        }
        resolve(false);
      });
    });
  }

  public stop(): void {
    if (this.audioEl) {
      this.audioEl.pause();
      this.audioEl.currentTime = 0;
      this.audioEl = null;
    }
    if (this.currentLineId !== null) {
      this.currentLineId = null;
      this.notify();
    }
  }
}

export const voiceAudioManager = new VoiceAudioManager();
