'use client';

/**
 * Lightweight Web Audio API music-box & tactile sound synthesizer.
 * Zero external audio assets needed; respects mute toggle gracefully.
 */
class RomanticSoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;
    try {
      if (!this.ctx) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext })
            .webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(next: boolean): void {
    this.muted = next;
    if (!next) {
      this.playChime(587.33);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  /** Soft celesta/music-box chime for navigation and opening notes */
  public playChime(freq = 587.33): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.16);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.03, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

      osc.connect(gain);
      overtone.connect(overtoneGain);
      overtoneGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 0.38);
      overtone.stop(now + 0.2);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  /** Crisp wax-seal pop + shimmer chord when opening the envelope */
  public playEnvelopeOpen(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 987.77];
    notes.forEach((freq, idx) => {
      try {
        const now = ctx.currentTime + idx * 0.07;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.13, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.48);
      } catch {
        // Ignore
      }
    });
  }

  /** Subtle warm heart stamp pop */
  public playHeartPop(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.exponentialRampToValueAtTime(840, now + 0.09);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch {
      // Ignore
    }
  }

  /** Gentle double-thump heartbeat for the hold-to-feel interaction */
  public playHeartbeat(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const thumps = [0, 0.18];
    thumps.forEach((offset, idx) => {
      try {
        const now = ctx.currentTime + offset;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(idx === 0 ? 112 : 92, now);
        osc.frequency.exponentialRampToValueAtTime(48, now + 0.12);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(idx === 0 ? 0.24 : 0.18, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      } catch {
        // Ignore
      }
    });
  }

  /** Playful boop when the 'No' button dodges */
  public playDodgeBoop(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.17);
    } catch {
      // Ignore
    }
  }

  /** Joyful romantic celesta fanfare when Aachu says YES */
  public playCelebrationFanfare(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const sequence = [
      { f: 523.25, t: 0.0, d: 0.28 },
      { f: 659.25, t: 0.13, d: 0.28 },
      { f: 783.99, t: 0.26, d: 0.32 },
      { f: 987.77, t: 0.39, d: 0.35 },
      { f: 1046.5, t: 0.54, d: 0.75 },
      { f: 783.99, t: 0.54, d: 0.72 },
      { f: 659.25, t: 0.54, d: 0.72 },
    ];
    sequence.forEach((n) => {
      try {
        const start = ctx.currentTime + n.t;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.16, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.001, start + n.d);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + n.d + 0.02);
      } catch {
        // Ignore
      }
    });
  }
}

export const soundEngine = new RomanticSoundEngine();
