"use client";

import { useEffect, useRef } from "react";
import mountKoodhMediaLogo from "./kmg-logo-mount";

/** Animated Koodh Media Group wordmark with the REC / shutter motif. */
export default function KmgLogo() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (ref.current && !ref.current.firstChild)
      mountKoodhMediaLogo(ref.current, { autoplay: true, ink: "#fff", ui: "#fff", from: "#B78CFF", to: "#F96F4F" });
  }, []);
  return <span ref={ref} className="logo" aria-hidden="true" />;
}
