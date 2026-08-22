"use client";

import { Heart } from "lucide-react";
import { useState } from "react";

const hearts = [
  { hidden: "Tap", revealed: "13", label: "Day" },
  { hidden: "Tap", revealed: "SEP", label: "Month" },
  { hidden: "Tap", revealed: "2026", label: "Year" },
];

export function HeartDateReveal() {
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);
  const complete = revealed.every(Boolean);

  function reveal(index: number) {
    setRevealed((current) => current.map((value, itemIndex) => value || itemIndex === index));
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(18);
  }

  return (
    <div className="heart-reveal-wrap">
      <div className="heart-row" aria-label="Tap each heart to reveal the wedding date">
        {hearts.map((heart, index) => (
          <div className="heart-item" key={heart.label}>
            <button
              type="button"
              className={revealed[index] ? "date-heart is-revealed" : "date-heart"}
              onClick={() => reveal(index)}
              aria-label={revealed[index] ? `${heart.label}: ${heart.revealed}` : `Reveal ${heart.label}`}
            >
              <Heart className="date-heart-icon" fill="currentColor" strokeWidth={0.8} aria-hidden="true" />
              <span>{revealed[index] ? heart.revealed : heart.hidden}</span>
            </button>
            <small>{heart.label}</small>
          </div>
        ))}
      </div>
      <p className={complete ? "revealed-date is-visible" : "revealed-date"} aria-live="polite">
        Sunday <span>♥</span> 4:00 PM — 7:00 PM
      </p>
    </div>
  );
}
