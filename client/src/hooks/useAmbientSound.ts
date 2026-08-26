/**
 * Suspended Shrine sound layer: low, sparse, and opt-in. The fade should feel like a distant room tone arriving,
 * never like a soundtrack starting. Keep volume deliberately subdued and stop cleanly when the visitor turns it off.
 */
import { useCallback, useEffect, useRef, useState } from "react";

type AmbientNodes = {
  context: AudioContext;
  master: GainNode;
  oscillators: OscillatorNode[];
  noise: AudioBufferSourceNode;
};

const getAudioContext = () => {
  const AudioContextConstructor = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  return AudioContextConstructor ? new AudioContextConstructor() : null;
};

export function useAmbientSound() {
  const [isEnabled, setIsEnabled] = useState(false);
  const nodesRef = useRef<AmbientNodes | null>(null);
  const suspendTimer = useRef<number | null>(null);

  const createSoundscape = useCallback(() => {
    const context = getAudioContext();
    if (!context) return null;

    const master = context.createGain();
    const compressor = context.createDynamicsCompressor();
    master.gain.value = 0.0001;
    compressor.threshold.value = -20;
    compressor.knee.value = 20;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.04;
    compressor.release.value = 0.35;
    master.connect(compressor).connect(context.destination);

    const droneFilter = context.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 680;
    droneFilter.Q.value = 0.42;
    droneFilter.connect(master);

    const oscillators = [65.41, 98, 130.81].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.38 : index === 1 ? 0.14 : 0.08;
      oscillator.connect(gain).connect(droneFilter);
      oscillator.start();
      return oscillator;
    });

    const noiseBuffer = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
    const noiseData = noiseBuffer.getChannelData(0);
    let previous = 0;
    for (let index = 0; index < noiseData.length; index += 1) {
      const white = Math.random() * 2 - 1;
      previous = previous * 0.984 + white * 0.016;
      noiseData[index] = previous;
    }
    const noise = context.createBufferSource();
    const noiseFilter = context.createBiquadFilter();
    const noiseGain = context.createGain();
    noise.buffer = noiseBuffer;
    noise.loop = true;
    noiseFilter.type = "bandpass";
    noiseFilter.frequency.value = 730;
    noiseFilter.Q.value = 0.16;
    noiseGain.gain.value = 0.11;
    noise.connect(noiseFilter).connect(noiseGain).connect(master);
    noise.start();

    return { context, master, oscillators, noise };
  }, []);

  const playConfirmationTone = useCallback((context: AudioContext, destination: AudioNode) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(392, now);
    oscillator.frequency.exponentialRampToValueAtTime(523.25, now + 0.48);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    oscillator.connect(gain).connect(destination);
    oscillator.start(now);
    oscillator.stop(now + 0.72);
  }, []);

  const toggle = useCallback(async () => {
    let nodes = nodesRef.current;
    if (!nodes) {
      nodes = createSoundscape();
      if (!nodes) return;
      nodesRef.current = nodes;
    }
    if (suspendTimer.current) window.clearTimeout(suspendTimer.current);
    if (isEnabled) {
      const now = nodes.context.currentTime;
      nodes.master.gain.cancelScheduledValues(now);
      nodes.master.gain.setValueAtTime(nodes.master.gain.value, now);
      nodes.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
      suspendTimer.current = window.setTimeout(() => void nodes?.context.suspend(), 820);
      setIsEnabled(false);
      return;
    }

    try {
      await nodes.context.resume();
      const now = nodes.context.currentTime;
      nodes.master.gain.cancelScheduledValues(now);
      nodes.master.gain.setValueAtTime(Math.max(0.0001, nodes.master.gain.value), now);
      nodes.master.gain.exponentialRampToValueAtTime(0.16, now + 1.65);
      playConfirmationTone(nodes.context, nodes.master);
      setIsEnabled(true);
    } catch {
      setIsEnabled(false);
    }
  }, [createSoundscape, isEnabled, playConfirmationTone]);

  useEffect(() => () => {
    if (suspendTimer.current) window.clearTimeout(suspendTimer.current);
    const nodes = nodesRef.current;
    if (!nodes) return;
    nodes.oscillators.forEach((oscillator) => oscillator.stop());
    nodes.noise.stop();
    void nodes.context.close();
  }, []);

  return { isEnabled, toggle };
}
