"use client";

import { LottieSvg } from "lottie-react";
import { useEffect, useState } from "react";
import flyingHearts from "@/source-assets/lottie/Flying hearts.json";

export function InvitationGate() {
  const [visible, setVisible] = useState(true);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [visible]);

  function openInvitation() {
    setOpening(true);
    window.scrollTo(0, 0);
    window.setTimeout(() => setVisible(false), 950);
  }

  if (!visible) return null;

  return (
    <div className={opening ? "invitation-gate is-opening" : "invitation-gate"}>
      <LottieSvg
        className="gate-hearts"
        src={flyingHearts}
        autoplay
        loop={false}
        aria-hidden="true"
      />
      <div className="gate-flower gate-flower-left" aria-hidden="true" />
      <div className="gate-flower gate-flower-right" aria-hidden="true" />
      <div className="gate-content">
        <p className="tiny-caps">You&apos;re invited</p>
        <h1>
          Niyas <span>&amp;</span> Salha
        </h1>
        <p className="gate-message">
          <span>are getting married!</span>
          <small>
            Seven years of love, kept quietly between two hearts. Now our story is blooming
            for all to see.
          </small>
        </p>
        <button type="button" className="open-invitation-button" onClick={openInvitation}>
          <span>♥</span> Open our story <span>♥</span>
        </button>
      </div>
    </div>
  );
}
