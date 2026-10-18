// Web Audio API Synthesizer for instant tactile dopamine feedback and offline ambient focus sounds

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Satisfying crisp chime when a habit is completed
 */
export function playHabitCompleteSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    // Frequency sweep from 587.33 (D5) to 880 (A5)
    osc.frequency.setValueAtTime(587.33, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);

    gain.gain.setValueAtTime(0.2, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.35);
  } catch (e) {
    console.debug('Audio playback note:', e);
  }
}

/**
 * Triumphant Level-Up / Daily Goal Fanfare
 */
export function playLevelUpSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startTime = now + idx * 0.09;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.4);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + 0.45);
    });
  } catch (e) {
    console.debug('Audio playback note:', e);
  }
}

/**
 * Peaceful meditation bell for timer completion
 */
export function playTimerBellSound(): void {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    const fundamental = 440; // A4
    const harmonics = [1, 2.76, 5.4, 8.93];

    harmonics.forEach((h, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(fundamental * h, now);

      const amp = 0.2 / (i + 1);
      gain.gain.setValueAtTime(amp, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 2.5);
    });
  } catch (e) {
    console.debug('Audio playback note:', e);
  }
}

// Ambient Noise Generator (Brown Noise & 40Hz Binaural Beats)
class AmbientSoundEngine {
  private activeSource: AudioNode | null = null;
  private isPlaying = false;
  private currentMode: 'brown' | 'binaural40' | 'none' = 'none';

  start(mode: 'brown' | 'binaural40'): void {
    this.stop();
    const ctx = getAudioContext();
    this.isPlaying = true;
    this.currentMode = mode;

    if (mode === 'brown') {
      // Brown noise generator (calming deep focus, ideal for ADHD / procrastinators)
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let lastOut = 0.0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        output[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = output[i];
        output[i] *= 3.5; // Gain compensation
      }

      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 400;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0.12, ctx.currentTime);

      whiteNoise.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      whiteNoise.start();
      this.activeSource = whiteNoise;
    } else if (mode === 'binaural40') {
      // 40Hz Gamma wave generator (Left: 200Hz, Right: 240Hz for 40Hz differential)
      const merger = ctx.createChannelMerger(2);

      const oscLeft = ctx.createOscillator();
      oscLeft.frequency.value = 200;

      const oscRight = ctx.createOscillator();
      oscRight.frequency.value = 240;

      const gainLeft = ctx.createGain();
      gainLeft.gain.value = 0.08;
      const gainRight = ctx.createGain();
      gainRight.gain.value = 0.08;

      oscLeft.connect(gainLeft);
      oscRight.connect(gainRight);

      gainLeft.connect(merger, 0, 0);
      gainRight.connect(merger, 0, 1);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.1, ctx.currentTime);

      merger.connect(masterGain);
      masterGain.connect(ctx.destination);

      oscLeft.start();
      oscRight.start();

      this.activeSource = masterGain;
    }
  }

  stop(): void {
    if (this.activeSource) {
      try {
        if ('stop' in this.activeSource && typeof (this.activeSource as AudioScheduledSourceNode).stop === 'function') {
          (this.activeSource as AudioScheduledSourceNode).stop();
        }
        this.activeSource.disconnect();
      } catch (e) {
        console.debug('Error stopping ambient audio:', e);
      }
      this.activeSource = null;
    }
    this.isPlaying = false;
    this.currentMode = 'none';
  }

  getMode(): 'brown' | 'binaural40' | 'none' {
    return this.currentMode;
  }

  getStatus(): boolean {
    return this.isPlaying;
  }
}

export const ambientSound = new AmbientSoundEngine();
