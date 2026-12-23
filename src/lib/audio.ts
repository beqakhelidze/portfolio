type SoundName = "step" | "arrive" | "click" | "open" | "fly";

class ExperienceAudio {
  private context: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambient: OscillatorNode[] = [];
  private enabled = false;
  private stepTimer = 0;

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
    if (!enabled) {
      this.stopAmbient();
      return;
    }
    this.ensure();
    this.startAmbient();
  }

  isEnabled() {
    return this.enabled;
  }

  play(name: SoundName) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;

    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.connect(gain);
    gain.connect(this.master);

    if (name === "step") {
      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(140, now);
      oscillator.frequency.exponentialRampToValueAtTime(70, now + 0.08);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      oscillator.start(now);
      oscillator.stop(now + 0.1);
      return;
    }

    if (name === "click") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(620, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
      oscillator.start(now);
      oscillator.stop(now + 0.09);
      return;
    }

    if (name === "fly") {
      oscillator.type = "sawtooth";
      oscillator.frequency.setValueAtTime(180, now);
      oscillator.frequency.exponentialRampToValueAtTime(420, now + 0.35);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      oscillator.start(now);
      oscillator.stop(now + 0.42);
      return;
    }

    if (name === "open") {
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(320, now);
      oscillator.frequency.exponentialRampToValueAtTime(480, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      oscillator.start(now);
      oscillator.stop(now + 0.24);
      return;
    }

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(392, now);
    oscillator.frequency.exponentialRampToValueAtTime(523, now + 0.28);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    oscillator.start(now);
    oscillator.stop(now + 0.42);
  }

  tickFootsteps(delta: number, walking: boolean) {
    if (!walking || !this.enabled) {
      this.stepTimer = 0;
      return;
    }
    this.stepTimer += delta;
    if (this.stepTimer > 0.38) {
      this.stepTimer = 0;
      this.play("step");
    }
  }

  dispose() {
    this.stopAmbient();
    void this.context?.close();
    this.context = null;
    this.master = null;
  }

  private ensure() {
    if (typeof window === "undefined") return null;
    if (!this.context) {
      this.context = new AudioContext();
      this.master = this.context.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === "suspended") {
      void this.context.resume();
    }
    return this.context;
  }

  private startAmbient() {
    const ctx = this.ensure();
    if (!ctx || !this.master || this.ambient.length > 0) return;

    const frequencies = [110, 164.8, 196];
    frequencies.forEach((frequency, index) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      filter.type = "lowpass";
      filter.frequency.value = 420;
      gain.gain.value = index === 0 ? 0.018 : 0.01;
      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(this.master!);
      oscillator.start();
      this.ambient.push(oscillator);
    });
  }

  private stopAmbient() {
    this.ambient.forEach((oscillator) => {
      try {
        oscillator.stop();
      } catch {
        // Oscillator may already be stopped.
      }
    });
    this.ambient = [];
  }
}

export const experienceAudio = new ExperienceAudio();
