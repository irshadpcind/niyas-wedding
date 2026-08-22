"use client";

import { LottieSvg } from "lottie-react";
import { useEffect, useRef, useState } from "react";
import loveBurst from "@/source-assets/lottie/Love burst solid.json";

type Burst = {
  id: number;
  x: number;
  y: number;
};

export function TapBursts() {
  const [bursts, setBursts] = useState<Burst[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    function addBurst(event: PointerEvent) {
      if (event.pointerType === "mouse" && event.button !== 0) return;

      const id = nextId.current++;
      const burst = { id, x: event.clientX, y: event.clientY };
      setBursts((current) => [...current.slice(-3), burst]);

      window.setTimeout(() => {
        setBursts((current) => current.filter((item) => item.id !== id));
      }, 2400);
    }

    window.addEventListener("pointerdown", addBurst, true);
    return () => window.removeEventListener("pointerdown", addBurst, true);
  }, []);

  return (
    <div className="tap-burst-layer" aria-hidden="true">
      {bursts.map((burst) => (
        <LottieSvg
          key={burst.id}
          className="tap-burst"
          style={{ left: burst.x, top: burst.y }}
          src={loveBurst}
          autoplay
          loop={false}
          subscriptions={{
            complete: () => {
              setBursts((current) => current.filter((item) => item.id !== burst.id));
            },
          }}
        />
      ))}
    </div>
  );
}
