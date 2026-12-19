/**
 * Lightweight Web Audio synthesizer for mechanical typewriter cues:
 * - Roller jog / ratchet click when advancing a finished sheet
 * - Paper feed-out whoosh as a sheet leaves through the platen
 * - Carriage return zip + muted brass bell/clack during the pause
 * - Fresh sheet insertion slide + platen lock thud
 * - Choice strike click
 *
 * Strictly gated by the player's Typewriter Sound toggle so nothing plays
 * when sound effects are disabled. Requires zero external audio assets.
 */

class TypewriterMechanicsAudioController {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private volume = 0.55;

  public setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  public setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  public unlock(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private ensureNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const sampleCount = Math.floor(ctx.sampleRate * 0.7);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  private ready(): AudioContext | null {
    if (!this.enabled) return null;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return null;
    return ctx;
  }

  /** Soft mechanical ratchet click when the roller catches the sheet. */
  public playRollerJog(): void {
    const ctx = this.ready();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const g = this.volume;

      for (let i = 0; i < 3; i++) {
        const t = now + i * 0.042;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(145 - i * 12, t);
        osc.frequency.exponentialRampToValueAtTime(58, t + 0.022);
        gain.gain.setValueAtTime(0.032 * g, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.03);
      }
    } catch {
      // Silent fallback
    }
  }

  /** Filtered paper friction sweep as a finished sheet feeds upward and out. */
  public playPaperFeedOut(): void {
    const ctx = this.ready();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const g = this.volume;
      const buffer = this.ensureNoiseBuffer(ctx);

      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(950, now);
      filter.frequency.exponentialRampToValueAtTime(2400, now + 0.34);
      filter.Q.setValueAtTime(1.1, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.095 * g, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.44);
    } catch {
      // Silent fallback
    }
  }

  /** Brief carriage return mechanical zip and soft metallic stop. */
  public playCarriageReturn(): void {
    const ctx = this.ready();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const g = this.volume;
      const buffer = this.ensureNoiseBuffer(ctx);

      // Soft zip glide
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(620, now);
      filter.frequency.linearRampToValueAtTime(1180, now + 0.14);
      filter.Q.setValueAtTime(2.6, now);

      const zipGain = ctx.createGain();
      zipGain.gain.setValueAtTime(0.0001, now);
      zipGain.gain.linearRampToValueAtTime(0.042 * g, now + 0.03);
      zipGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      src.connect(filter);
      filter.connect(zipGain);
      zipGain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.17);

      // Very soft mechanical stop clack
      const osc = ctx.createOscillator();
      const clackGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(195, now + 0.145);
      osc.frequency.exponentialRampToValueAtTime(62, now + 0.185);
      clackGain.gain.setValueAtTime(0.048 * g, now + 0.145);
      clackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      osc.connect(clackGain);
      clackGain.connect(ctx.destination);
      osc.start(now + 0.145);
      osc.stop(now + 0.195);
    } catch {
      // Silent fallback
    }
  }

  /** Soft rustle and platen grip thud as a fresh blank sheet seats into place. */
  public playPaperInsert(): void {
    const ctx = this.ready();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const g = this.volume;
      const buffer = this.ensureNoiseBuffer(ctx);

      const src = ctx.createBufferSource();
      src.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1850, now);
      filter.frequency.exponentialRampToValueAtTime(880, now + 0.34);
      filter.Q.setValueAtTime(1.0, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.08 * g, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.38);

      // Gentle bail-bar settle tap at end of insert
      const tapTime = now + 0.28;
      const osc = ctx.createOscillator();
      const tapGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(240, tapTime);
      osc.frequency.exponentialRampToValueAtTime(75, tapTime + 0.04);
      tapGain.gain.setValueAtTime(0.04 * g, tapTime);
      tapGain.gain.exponentialRampToValueAtTime(0.0001, tapTime + 0.045);
      osc.connect(tapGain);
      tapGain.connect(ctx.destination);
      osc.start(tapTime);
      osc.stop(tapTime + 0.05);
    } catch {
      // Silent fallback
    }
  }

  /** Distinct firm key-strike sound when confirming a numbered choice. */
  public playChoiceSelectClick(): void {
    const ctx = this.ready();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const g = this.volume;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.032);
      gain.gain.setValueAtTime(0.055 * g, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // Silent fallback
    }
  }
}

export const typewriterMechanicsAudio = new TypewriterMechanicsAudioController();
