
import React from "react";
import { Code, Monitor, Laptop, Terminal, Webcam } from "lucide-react";

// Config: icons array and how many floating icons to render
const iconDefs = [
  { Icon: Code, color: "#4299e1" },
  { Icon: Monitor, color: "#2563eb" },
  { Icon: Laptop, color: "#4f46e5" },
  { Icon: Terminal, color: "#6366f1" },
  { Icon: Webcam, color: "#93c5fd" }
];

const FLOATING_ICONS = 14;

function getRandom(arr: any[]) {
  return arr[Math.floor(Math.random() * arr.length)];
}

const FloatingIcon = ({ idx }: { idx: number }) => {
  // Deterministic, but visually random: each idx picks position/size/animation
  const icon = iconDefs[idx % iconDefs.length];
  // vertical (top) and horizontal (left) positions in viewport %
  const top = 8 + ((idx * 41) % 86); // 8% - 94%
  const left = 3 + ((idx * 67) % 94); // 3% - 97%
  const size = 34 + ((idx * 19) % 46); // px
  const duration = 9 + ((idx * 29) % 9); // secs
  const delay = (idx * 1.7) % 8; // secs
  const blur = idx % 3 === 0 ? "blur-[2.5px]" : idx % 3 === 1 ? "blur-[1.5px]" : "";

  // drifting up+down amplitude (randomize slightly per idx)
  const float = 10 + ((idx * 5) % 16); // px

  // animation chooses up/down direction and delay
  const animName = idx % 2 === 0 ? "float-sway-up" : "float-sway-down";

  return (
    <div
      className={`pointer-events-none absolute z-0 transition-all duration-300 select-none ${blur}`}
      style={{
        top: `${top}%`,
        left: `${left}%`,
        opacity: 0.19 + (idx % 4) * 0.13,
        animation: `${animName} ${duration}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
        filter: `drop-shadow(0 2px 6px #60a5fa70)`
      }}
      aria-hidden
    >
      <icon.Icon size={size} color={icon.color} strokeWidth={1.4} />
    </div>
  );
};

const AnimatedBackground = () => (
  <div
    className="pointer-events-none fixed inset-0 w-full h-full z-[1] overflow-hidden"
    aria-hidden
  >
    <div className="absolute inset-0 w-full h-full">
      {/* Render a bunch of floating icons */}
      {new Array(FLOATING_ICONS).fill(0).map((_, idx) => (
        <FloatingIcon key={idx} idx={idx} />
      ))}
    </div>
    {/* Animations injected (Tailwind doesn't support custom keyframes in TSX) */}
    <style>{`
      @keyframes float-sway-up {
        0% { transform: translateY(0px) scale(1);}
        50% { transform: translateY(-15px) scale(1.03);}
        100% { transform: translateY(0px) scale(1);}
      }
      @keyframes float-sway-down {
        0% { transform: translateY(0px) scale(1);}
        50% { transform: translateY(12px) scale(0.97);}
        100% { transform: translateY(0px) scale(1);}
      }
    `}</style>
  </div>
);

export default AnimatedBackground;
