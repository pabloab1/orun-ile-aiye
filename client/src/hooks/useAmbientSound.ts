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
    master.gain.value = 0;
    master.connect(context.destination);

    const droneFilter = context.createBiquadFilter();
    droneFilter.type = "lowpass";
    droneFilter.frequency.value = 310;
    droneFilter.Q.value = 0.65;
    droneFilter.connect(master);

    const oscillators = [55, 82.41, 110].map((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = index === 0 ? "sine" : "triangle";
      oscillator.frequency.value = frequency;
      gain.gain.value = index === 0 ? 0.22 : 0.052;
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
    noiseFilter.frequency.value = 520;
    noiseFilter.Q.value = 0.22;
    noiseGain.gain.value = 0.075;
    noise.connect(noiseFilter).connect(noiseGain).connect(master);
    noise.start();

    return { context, master, oscillators, noise };
  }, []);

  const toggle = useCallback(async () => {
    let nodes = nodesRef.current;
    if (!nodes) {
      nodes = createSoundscape();
      if (!nodes) return;
      nodesRef.current = nodes;
    }
    if (suspendTimer.current) window.clearTimeout(suspendTimer.current);
    const now = nodes.context.currentTime;

    if (isEnabled) {
      nodes.master.gain.cancelScheduledValues(now);
      nodes.master.gain.setValueAtTime(nodes.master.gain.value, now);
      nodes.master.gain.linearRampToValueAtTime(0, now + 0.75);
      suspendTimer.current = window.setTimeout(() => void nodes?.context.suspend(), 820);
      setIsEnabled(false);
      return;
    }

    await nodes.context.resume();
    nodes.master.gain.cancelScheduledValues(now);
    nodes.master.gain.setValueAtTime(Math.max(0, nodes.master.gain.value), now);
    nodes.master.gain.linearRampToValueAtTime(0.075, now + 1.65);
    setIsEnabled(true);
  }, [createSoundscape, isEnabled]);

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
