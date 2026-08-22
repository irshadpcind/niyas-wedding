"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";

const WEDDING_TIME = new Date("2026-09-13T16:00:00+05:30").getTime();

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft | null {
  const difference = WEDDING_TIME - Date.now();

  if (difference <= 0) return null;

  return {
    days: Math.floor(difference / 86_400_000),
    hours: Math.floor((difference / 3_600_000) % 24),
    minutes: Math.floor((difference / 60_000) % 60),
    seconds: Math.floor((difference / 1_000) % 60),
  };
}

const units: Array<[keyof TimeLeft, string]> = [
  ["days", "Days"],
  ["hours", "Hours"],
  ["minutes", "Minutes"],
  ["seconds", "Seconds"],
];

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const update = () => {
      setTimeLeft(getTimeLeft());
      setReady(true);
    };

    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (ready && !timeLeft) {
    return <p className="countdown-arrived">Today, our forever begins.</p>;
  }

  return (
    <div className="countdown-grid" aria-label="Countdown to the wedding">
      {units.map(([key, label]) => (
        <div className="countdown-unit" key={key}>
          <Heart className="countdown-heart" fill="currentColor" strokeWidth={0.75} aria-hidden="true" />
          <span>{ready && timeLeft ? String(timeLeft[key]).padStart(2, "0") : "––"}</span>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
