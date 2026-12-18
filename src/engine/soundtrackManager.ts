import { EndingId, GameState, TextSpeed } from '../types/game';
import { resolvePublicAssetPath } from './assetPath';

export type MusicMood =
  | 'title'
  | 'daily'
  | 'somber'
  | 'tension'
  | 'reunion'
  | 'caught';

export const MUSIC_TRACKS: Record<MusicMood, string> = {
  title: resolvePublicAssetPath(
    'assets/aistudio/echoes_of_lumen-piano-soft-sad-promise-melody-589288_e08d3c05.mp3'
  ),
  daily: resolvePublicAssetPath(
    'assets/aistudio/leberch-lovely-piano-252204_88e674b8.mp3'
  ),
  somber: resolvePublicAssetPath(
    'assets/aistudio/echoes_of_lumen-sad-piano-591198_d94595ee.mp3'
  ),
  tension: resolvePublicAssetPath(
    'assets/aistudio/leberch-inspirational-piano-adventure-248034_87b2a1b6.mp3'
  ),
  reunion: resolvePublicAssetPath(
    'assets/aistudio/leberch-lovely-piano-252204_88e674b8.mp3'
  ),
  caught: resolvePublicAssetPath(
    'assets/aistudio/echoes_of_lumen-sad-piano-591198_d94595ee.mp3'
  ),
};

export const TYPEWRITER_SFX_SRC = resolvePublicAssetPath(
  'assets/aistudio/kave_msri-typewriter-sound-effect-312919_c95f20ff.mp3'
);

export function resolveMusicMood(options: {
  inGame: boolean;
  prototypeMode: boolean;
  gameState: GameState | null;
  isEnding: boolean;
  endingId?: EndingId | null;
}): MusicMood {
  const { inGame, prototypeMode, gameState, isEnding, endingId } = options;

  if (!inGame) {
    return 'title';
  }

  if (isEnding && endingId) {
    return endingId.endsWith('2') ? 'caught' : 'reunion';
  }

  if (prototypeMode) {
    return 'daily';
  }

  if (!gameState) {
    return 'title';
  }

  if (
    (gameState.activeCampaign && gameState.activeCampaign !== 'patience') ||
    gameState.turningPointReached
  ) {
    return 'tension';
  }

  if (
    gameState.activeCampaign === 'patience' ||
    gameState.timePeriod === 'night' ||
    gameState.locationId === 'border_bernauer' ||
    gameState.locationId === 'detention_interrogation'
  ) {
    return 'somber';
  }

  return 'daily';
}

class SoundtrackManager {
  private audioEl: HTMLAudioElement | null = null;
  private fadingAudioEls = new Set<HTMLAudioElement>();
  private currentSrc: string | null = null;
  private desiredMood: MusicMood = 'title';
  private enabled = true;
  private volume = 0.45;
  private unlockBound = false;
  private fadeFrame: number | null = null;

  private ensureUnlockListeners(): void {
    if (typeof window === 'undefined' || this.unlockBound) return;
    this.unlockBound = true;

    const handleUnlock = () => {
      if (!this.enabled) return;
      if (this.audioEl && this.audioEl.paused) {
        this.playCurrentOrCreate();
      } else if (!this.audioEl) {
        this.applyMood(this.desiredMood);
      }
    };

    window.addEventListener('pointerdown', handleUnlock, { passive: true });
    window.addEventListener('keydown', handleUnlock, { passive: true });
  }

  private cancelFade(): void {
    if (this.fadeFrame !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(this.fadeFrame);
      this.fadeFrame = null;
    }
  }

  private fadeOutAndDispose(el: HTMLAudioElement, durationMs = 450): void {
    if (typeof window === 'undefined') {
      el.pause();
      return;
    }
    this.fadingAudioEls.add(el);
    const startVolume = el.volume;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      el.volume = Math.max(0, startVolume * (1 - t));
      if (t < 1 && this.fadingAudioEls.has(el)) {
        window.requestAnimationFrame(step);
      } else {
        el.pause();
        el.src = '';
        this.fadingAudioEls.delete(el);
      }
    };
    window.requestAnimationFrame(step);
  }

  private fadeIn(el: HTMLAudioElement, targetVol: number, durationMs = 750): void {
    if (typeof window === 'undefined') {
      el.volume = targetVol;
      return;
    }
    this.cancelFade();
    const startTime = performance.now();
    el.volume = 0;

    const step = (now: number) => {
      if (this.audioEl !== el || !this.enabled) {
        this.fadeFrame = null;
        return;
      }
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / durationMs);
      el.volume = Math.min(1, Math.max(0, targetVol * t));
      if (t < 1) {
        this.fadeFrame = window.requestAnimationFrame(step);
      } else {
        this.fadeFrame = null;
      }
    };
    this.fadeFrame = window.requestAnimationFrame(step);
  }

  private playCurrentOrCreate(): void {
    if (typeof window === 'undefined' || !this.enabled) return;
    const targetSrc = MUSIC_TRACKS[this.desiredMood];

    if (this.audioEl && this.currentSrc === targetSrc) {
      if (this.audioEl.paused) {
        this.audioEl
          .play()
          .then(() => {
            if (this.audioEl) {
              this.fadeIn(this.audioEl, this.volume, 500);
            }
          })
          .catch(() => {
            // Autoplay blocked until next user gesture
          });
      }
      return;
    }

    this.applyMood(this.desiredMood);
  }

  private applyMood(mood: MusicMood): void {
    if (typeof window === 'undefined') return;
    this.ensureUnlockListeners();
    this.desiredMood = mood;

    if (!this.enabled) {
      return;
    }

    const targetSrc = MUSIC_TRACKS[mood];
    if (this.audioEl && this.currentSrc === targetSrc) {
      if (this.audioEl.paused) {
        this.audioEl
          .play()
          .then(() => {
            if (this.audioEl) {
              this.fadeIn(this.audioEl, this.volume, 500);
            }
          })
          .catch(() => {});
      }
      return;
    }

    if (this.audioEl) {
      this.fadeOutAndDispose(this.audioEl, 500);
      this.audioEl = null;
    }

    const next = new Audio(targetSrc);
    next.loop = true;
    next.preload = 'auto';
    next.volume = 0;

    this.audioEl = next;
    this.currentSrc = targetSrc;

    next
      .play()
      .then(() => {
        if (this.audioEl === next && this.enabled) {
          this.fadeIn(next, this.volume, 800);
        }
      })
      .catch(() => {
        // Browser blocked autoplay before first gesture; unlock listeners will resume
      });
  }

  public setMood(mood: MusicMood): void {
    this.applyMood(mood);
  }

  public unlock(): void {
    if (!this.enabled) return;
    this.playCurrentOrCreate();
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.cancelFade();
      if (this.audioEl) {
        this.audioEl.pause();
      }
    } else {
      this.playCurrentOrCreate();
    }
  }

  public setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.audioEl && this.enabled && !this.audioEl.paused) {
      this.cancelFade();
      this.audioEl.volume = this.volume;
    }
  }
}

export const soundtrackManager = new SoundtrackManager();

const SPEED_PLAYBACK_RATE: Record<TextSpeed, number> = {
  slow: 0.84,
  normal: 1.0,
  fast: 1.24,
};

class TypewriterAudioController {
  private audioEl: HTMLAudioElement | null = null;
  private activeTokens = new Set<string>();
  private enabled = true;
  private hasStartedOnce = false;
  private loadFailed = false;
  private volume = 0.58;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || this.loadFailed) return null;
    if (!this.audioEl) {
      const el = new Audio(TYPEWRITER_SFX_SRC);
      el.loop = true;
      el.preload = 'auto';
      el.volume = this.volume;
      el.addEventListener('error', () => {
        this.loadFailed = true;
      });
      this.audioEl = el;
    }
    return this.audioEl;
  }

  public isFileReady(): boolean {
    return !this.loadFailed;
  }

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.activeTokens.clear();
      this.pauseAudio();
    }
  }

  private pauseAudio(): void {
    if (this.audioEl && !this.audioEl.paused) {
      this.audioEl.pause();
    }
  }

  public start(token: string, textSpeed: TextSpeed): void {
    if (!this.enabled) return;
    this.activeTokens.add(token);

    const el = this.ensureAudio();
    if (!el) return;

    el.playbackRate = SPEED_PLAYBACK_RATE[textSpeed];
    el.volume = this.volume;

    if (!this.hasStartedOnce) {
      this.hasStartedOnce = true;
      // Nudge slightly past any leading silence so the first keystroke registers promptly
      try {
        if (el.currentTime < 0.12) {
          el.currentTime = 0.12;
        }
      } catch {
        // Ignore seek errors before metadata is loaded
      }
    }

    if (el.paused) {
      el.play().catch(() => {
        // Ignore browser autoplay rejection before first user interaction
      });
    }
  }

  public pauseForBreak(token: string): void {
    this.activeTokens.delete(token);
    if (this.activeTokens.size === 0) {
      this.pauseAudio();
    }
  }

  public stop(token: string): void {
    this.activeTokens.delete(token);
    if (this.activeTokens.size === 0) {
      this.pauseAudio();
    }
  }

  public stopAll(): void {
    this.activeTokens.clear();
    this.pauseAudio();
  }
}

export const typewriterAudio = new TypewriterAudioController();
