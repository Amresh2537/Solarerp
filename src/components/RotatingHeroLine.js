"use client";

import { useEffect, useState } from "react";

const lines = [
  "Grow Without Limits.",
  "Turn Sunlight Into Success.",
  "Lead Every Project Forward.",
  "Build Smarter. Scale Faster.",
  "Make Every Watt Count.",
];

export default function RotatingHeroLine() {
  const [line, setLine] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setVisible(false);
      window.setTimeout(() => {
        setLine((current) => (current + 1) % lines.length);
        setVisible(true);
      }, 220);
    }, 3200);
    return () => window.clearInterval(timer);
  }, []);

  return <span className={`inline-block text-emerald-700 transition-all duration-200 ${visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"}`}>{lines[line]}</span>;
}
