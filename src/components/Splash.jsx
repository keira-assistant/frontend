import { useState } from "react";

// Keira's 5×7 LED glyphs where x marks a lit one
const G = {
  k: ["x....", "x....", "x..x.", "x.x..", "xx...", "x.x..", "x..x."],
  e: [".....", ".....", ".xxx.", "x...x", "xxxxx", "x....", ".xxx."],
  i: ["..x..", ".....", ".xx..", "..x..", "..x..", "..x..", ".xxx."],
  r: [".....", ".....", "x.xx.", "xx..x", "x....", "x....", "x...."],
  a: [".....", ".....", ".xxx.", "....x", ".xxxx", "x...x", ".xxxx"],
};
const COLS = 5 * 6 - 1;
const DOTS = [..."keira"].flatMap((ch, g) =>
  G[ch].flatMap((row, y) =>
    [...row].map((c, x) => ({ on: c === "x", x: g * 6 + x, y })),
  ),
);

// Storage can be blocked, a failed read just shows the intro
const seen = () => {
  try {
    return sessionStorage.getItem("splash") === "1";
  } catch {
    return false;
  }
};

// Intro once per session so reopening the app feels instant
export default function Splash() {
  const [done, setDone] = useState(seen);

  const finish = () => {
    setDone(true);
    try {
      sessionStorage.setItem("splash", "1");
    } catch {
      // Private mode can refuse it, the intro then plays again next time
    }
  };
  if (done) return null;
  return (
    <div
      className="splash fixed inset-0 z-50 flex items-center justify-center bg-canvas pb-[35dvh]"
      onAnimationEnd={(e) => e.target === e.currentTarget && finish()}
    >
      <svg
        viewBox={`0 0 ${COLS * 10} 70`}
        className="w-[72vw] max-w-96"
        role="img"
        aria-label="Keira"
      >
        {DOTS.map(({ on, x, y }) => (
          <circle
            key={`${x}-${y}`}
            className={on ? "splash-led" : "splash-grid"}
            cx={x * 10 + 5}
            cy={y * 10 + 5}
            r={on ? 3.8 : 1.4}
          />
        ))}
      </svg>
    </div>
  );
}
