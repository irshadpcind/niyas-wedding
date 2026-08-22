"use client";

import { Music2, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { sitePath } from "@/lib/site-path";

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.3;

    const onEnded = () => setPlaying(false);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    const beginPlayback = async () => {
      try {
        audio.volume = 0.3;
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    };

    void beginPlayback();

    const beginOnFirstTouch = () => {
      if (audio.paused) void beginPlayback();
      window.removeEventListener("pointerdown", beginOnFirstTouch, true);
      window.removeEventListener("touchstart", beginOnFirstTouch, true);
    };

    window.addEventListener("pointerdown", beginOnFirstTouch, { capture: true, once: true });
    window.addEventListener("touchstart", beginOnFirstTouch, { capture: true, once: true, passive: true });
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    return () => {
      window.removeEventListener("pointerdown", beginOnFirstTouch, true);
      window.removeEventListener("touchstart", beginOnFirstTouch, true);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="music-control">
      <audio
        ref={audioRef}
        src={sitePath("/audio/wedding-song.mp3")}
        autoPlay
        loop
        preload="auto"
      />
      <button
        type="button"
        className={playing ? "music-button is-playing" : "music-button"}
        onClick={togglePlayback}
        aria-label={playing ? "Pause background music" : "Play background music"}
      >
        <Music2 aria-hidden="true" size={17} />
        <span>{playing ? "Our song is playing" : "Play our song"}</span>
        {playing ? <Pause aria-hidden="true" size={14} /> : <Play aria-hidden="true" size={14} />}
      </button>
    </div>
  );
}
