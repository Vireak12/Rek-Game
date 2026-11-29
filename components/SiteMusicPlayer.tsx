"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const preferenceKey = "rek-music-enabled";
const preferenceEvent = "rek-music-preference-change";

export default function SiteMusicPlayer() {
  const { t } = useLanguage();
  const [enabled, setEnabled] = useState(false);
  const [initialized, setInitialized] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [error, setError] = useState("");
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    function syncPreference() {
      try {
        setEnabled(localStorage.getItem(preferenceKey) === "true");
        setError("");
      } catch {
        setEnabled(true);
        setError(t("musicPreferenceReadError"));
      } finally {
        setInitialized(true);
      }
    }

    syncPreference();
    window.addEventListener(preferenceEvent, syncPreference);
    return () => window.removeEventListener(preferenceEvent, syncPreference);
  }, [t]);

  useEffect(() => {
    if (!initialized) return;
    const audio = audioRef.current;
    if (audio === null) return;
    if (!enabled) {
      audio.pause();
      audio.currentTime = 0;
      setAutoplayBlocked(false);
      return;
    }

    let active = true;
    function removeInteractionListeners() {
      window.removeEventListener("pointerdown", attemptPlayback);
      window.removeEventListener("keydown", attemptPlayback);
    }
    function attemptPlayback() {
      if (!active) return;
      const currentAudio = audioRef.current;
      if (!currentAudio) return;
      currentAudio.play()
        .then(() => {
          if (active) {
            setAutoplayBlocked(false);
            removeInteractionListeners();
          }
        })
        .catch(() => {
          if (active) setAutoplayBlocked(true);
        });
    }

    window.addEventListener("pointerdown", attemptPlayback);
    window.addEventListener("keydown", attemptPlayback);
    attemptPlayback();
    return () => {
      active = false;
      removeInteractionListeners();
    };
  }, [enabled, initialized]);

  return (
    <>
      <audio
        ref={audioRef}
        className="sr-only"
        loop
        preload="none"
        src="/music/The%20Best%20of%20Classical%20Cambodian%20Music,%20Vol.%201.mp3"
        aria-hidden="true"
        tabIndex={-1}
        onError={() => setError(t("gameMusicLoadError"))}
      />
      {autoplayBlocked && <span className="sr-only" role="status">{t("gameMusicAutoplayBlocked")}</span>}
      {error && <span className="sr-only" role="alert">{error}</span>}
    </>
  );
}
