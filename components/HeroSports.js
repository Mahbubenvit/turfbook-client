"use client";
import { useEffect, useState } from "react";
import Player from "./Player";
import { Cricket, Basketball, Tennis, Badminton } from "./SportScenes";
import { SPORTS } from "@/lib/sports";

const SCENES = [
  { key: "football", Scene: Player, bg: "from-green-500 to-emerald-800" },
  { key: "cricket", Scene: Cricket, bg: "from-amber-500 to-orange-700" },
  { key: "basketball", Scene: Basketball, bg: "from-violet-500 to-fuchsia-700" },
  { key: "tennis", Scene: Tennis, bg: "from-lime-400 to-green-700" },
  { key: "badminton", Scene: Badminton, bg: "from-sky-500 to-indigo-700" },
];

// হিরোতে ৫টি খেলার animation একটার পর একটা চলে; ক্লিক করলে সেটাতেই থাকে
export default function HeroSports({ onPick }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % SCENES.length), 5200);
    return () => clearInterval(timer);
  }, [paused]);

  const { key, Scene } = SCENES[index];
  const sport = SPORTS[key];

  return (
    <div className="relative flex flex-col items-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative flex h-[22rem] w-full max-w-md items-center justify-center">
        {SCENES.map((s) => (
          <div key={s.key} className={`absolute h-72 w-72 rounded-full bg-gradient-to-br transition-opacity duration-700 ${s.bg} ${s.key === key ? "opacity-85" : "opacity-0"}`} />
        ))}
        <div className="absolute h-80 w-80 rounded-full border border-white/10" />
        {/* key বদলালে component নতুন করে বসে, তাই animation শুরু থেকে চলে */}
        <Scene key={key} className="rise relative h-[22rem] w-full drop-shadow-2xl" />
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
        {SCENES.map((s, i) => (
          <button key={s.key} onClick={() => { setIndex(i); setPaused(true); }} aria-label={SPORTS[s.key].label} title={SPORTS[s.key].label}
            className={`flex h-10 w-10 items-center justify-center rounded-full text-xl transition ${i === index ? "scale-110 bg-white shadow-lg" : "bg-white/10 hover:bg-white/25"}`}>
            {SPORTS[s.key].icon}
          </button>
        ))}
      </div>
      <button onClick={() => onPick(key)} className="mt-3 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur transition hover:bg-white/20">
        Browse {sport.label.toLowerCase()} turfs →
      </button>
    </div>
  );
}
