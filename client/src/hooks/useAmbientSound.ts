/**
 * Suspended Shrine sound layer: three natural realms crossfade with the visual ascent.
 * Ilé-Ayé is rain and forest, the Veil is leaf-rain and high air, and Òrun is open night sky.
 */
import { useCallback, useEffect, useRef, useState } from "react";

type Realm = "Ilé-Ayé" | "Veil" | "Òrun";
type Mix = Record<Realm, number>;
type TrackMap = Record<Realm, HTMLAudioElement>;

const sources: Record<Realm, string> = {
  "Ilé-Ayé": "/manus-storage/orun-forest-rain_a7804609.mp3",
  Veil: "/manus-storage/orun-veil-ambience_37997ae1.mp3",
  Òrun: "/manus-storage/orun-sky-ambience_e704a6dc.mp3",
};

const realmOrder: Realm[] = ["Ilé-Ayé", "Veil", "Òrun"];
const masterVolume = 0.42;

function realmMix(progress: number): Mix {
  const position = Math.max(0, Math.min(1, progress));
  if (position < 0.3) return { "Ilé-Ayé": 1, Veil: 0, Òrun: 0 };
  if (position < 0.5) {
    const crossfade = (position - 0.3) / 0.2;
    return { "Ilé-Ayé": 1 - crossfade, Veil: crossfade, Òrun: 0 };
  }
  if (position < 0.7) {
    const crossfade = (position - 0.5) / 0.2;
    return { "Ilé-Ayé": 0, Veil: 1 - crossfade, Òrun: crossfade };
  }
  return { "Ilé-Ayé": 0, Veil: 0, Òrun: 1 };
}

function strongestRealm(mix: Mix): Realm {
  return realmOrder.reduce((current, candidate) => mix[candidate] > mix[current] ? candidate : current, "Ilé-Ayé");
}

export function useAmbientSound(progress: number) {
  const [isEnabled, setIsEnabled] = useState(false);
  const [activeRealm, setActiveRealm] = useState<Realm>("Ilé-Ayé");
  const tracksRef = useRef<TrackMap | null>(null);
  const animationRef = useRef<number | null>(null);
  const enabledRef = useRef(false);

  const cancelFade = useCallback(() => {
    if (animationRef.current !== null) {
      window.cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  const getTracks = useCallback(() => {
    if (tracksRef.current) return tracksRef.current;
    const tracks = realmOrder.reduce((all, realm) => {
      const audio = new Audio(sources[realm]);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      all[realm] = audio;
      return all;
    }, {} as TrackMap);
    tracksRef.current = tracks;
    return tracks;
  }, []);

  const fadeToMix = useCallback((mix: Mix, duration: number, afterFade?: () => void) => {
    const tracks = getTracks();
    cancelFade();
    const startedAt = performance.now();
    const startVolumes = realmOrder.reduce((all, realm) => ({ ...all, [realm]: tracks[realm].volume }), {} as Mix);
    const step = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      realmOrder.forEach((realm) => {
        const target = mix[realm] * masterVolume;
        tracks[realm].volume = startVolumes[realm] + (target - startVolumes[realm]) * eased;
      });
      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(step);
      } else {
        animationRef.current = null;
        afterFade?.();
      }
    };
    animationRef.current = window.requestAnimationFrame(step);
  }, [cancelFade, getTracks]);

  const updateRealmMix = useCallback((nextProgress: number, duration = 620) => {
    const nextMix = realmMix(nextProgress);
    setActiveRealm(strongestRealm(nextMix));
    if (enabledRef.current) fadeToMix(nextMix, duration);
  }, [fadeToMix]);

  useEffect(() => {
    updateRealmMix(progress);
  }, [progress, updateRealmMix]);

  const toggle = useCallback(async () => {
    const tracks = getTracks();
    if (enabledRef.current) {
      enabledRef.current = false;
      fadeToMix({ "Ilé-Ayé": 0, Veil: 0, Òrun: 0 }, 800, () => realmOrder.forEach((realm) => tracks[realm].pause()));
      setIsEnabled(false);
      return;
    }

    try {
      const currentMix = realmMix(progress);
      await Promise.all(realmOrder.map((realm) => tracks[realm].play()));
      enabledRef.current = true;
      fadeToMix(currentMix, 1650);
      setActiveRealm(strongestRealm(currentMix));
      setIsEnabled(true);
    } catch {
      enabledRef.current = false;
      setIsEnabled(false);
    }
  }, [fadeToMix, getTracks, progress]);

  useEffect(() => () => {
    cancelFade();
    const tracks = tracksRef.current;
    if (!tracks) return;
    realmOrder.forEach((realm) => {
      tracks[realm].pause();
      tracks[realm].src = "";
    });
  }, [cancelFade]);

  return { isEnabled, activeRealm, toggle };
}
