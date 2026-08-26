/**
 * Suspended Shrine sound layer: natural rain and forest air, not synthetic texture.
 * It remains opt-in, fades in slowly after the visitor's gesture, and stops cleanly on request.
 */
import { useCallback, useEffect, useRef, useState } from "react";

const forestRainSource = "/manus-storage/orun-forest-rain_a7804609.mp3";

export function useAmbientSound() {
  const [isEnabled, setIsEnabled] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const animationRef = useRef<number | null>(null);

  const cancelFade = useCallback(() => {
    if (animationRef.current !== null) {
      window.cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  const fadeTo = useCallback((audio: HTMLAudioElement, target: number, duration: number, afterFade?: () => void) => {
    cancelFade();
    const startedAt = performance.now();
    const startVolume = audio.volume;
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      audio.volume = startVolume + (target - startVolume) * eased;
      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(step);
      } else {
        animationRef.current = null;
        afterFade?.();
      }
    };
    animationRef.current = window.requestAnimationFrame(step);
  }, [cancelFade]);

  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;
    const audio = new Audio(forestRainSource);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;
    return audio;
  }, []);

  const toggle = useCallback(async () => {
    const audio = getAudio();
    if (isEnabled) {
      fadeTo(audio, 0, 800, () => audio.pause());
      setIsEnabled(false);
      return;
    }

    try {
      await audio.play();
      fadeTo(audio, 0.42, 1650);
      setIsEnabled(true);
    } catch {
      setIsEnabled(false);
    }
  }, [fadeTo, getAudio, isEnabled]);

  useEffect(() => () => {
    cancelFade();
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = "";
  }, [cancelFade]);

  return { isEnabled, toggle };
}
