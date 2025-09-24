

import React, { useMemo } from "react";
import ourlogo from "./ourlogo.png"

type Node = { x: number; y: number; r: number };

const Header: React.FC = () => {
  const handleDiscoverClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  // ViewBox we draw into (keeps proportions the same everywhere)
  const VB = { w: 1200, h: 800 };

  // Deterministic tiny PRNG so layout is stable
  const points = useMemo<Node[]>(() => {
    const seed = 7331;
    const mulberry32 = (a: number) => () => {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const rand = mulberry32(seed);
    const N = 60; // small & elegant
    return Array.from({ length: N }, () => ({
      x: rand() * VB.w,
      y: rand() * VB.h,
      r: 1.2 + rand() * 2.0, // tiny nodes (px in viewBox space)
    }));
  }, []);

  // Connect each node to its two nearest neighbors
  const edges = useMemo(() => {
    const e: Array<[number, number]> = [];
    for (let i = 0; i < points.length; i++) {
      const dists = points
        .map((p, j) => ({
          j,
          d: i === j ? Infinity : Math.hypot(points[i].x - p.x, points[i].y - p.y),
        }))
        .sort((a, b) => a.d - b.d)
        .slice(0, 2);
      for (const { j } of dists) if (i < j) e.push([i, j]);
    }
    return e;
  }, [points]);

  return (
    <header className="relative min-h-screen flex items-center justify-center bg-grid-slate-700/[0.2] overflow-hidden">
      {/* Subtle network background (fades to 0 at bottom) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 28%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,1) 28%, rgba(0,0,0,0) 100%)",
        }}
      >
        {/* Slight oversize + pan to create gentle movement */}
        <svg
          className="absolute w-[120%] h-[120%] -top-[10%] -left-[10%] network-pan"
          viewBox={`0 0 ${VB.w} ${VB.h}`}
          preserveAspectRatio="xMidYMid slice" // prevents stretching
        >
          {/* connections */}
          <g stroke="#67E8F9" strokeOpacity="0.10" vectorEffect="non-scaling-stroke" strokeWidth={1}>
            {edges.map(([a, b], idx) => (
              <line
                key={idx}
                x1={points[a].x}
                y1={points[a].y}
                x2={points[b].x}
                y2={points[b].y}
              />
            ))}
          </g>
          {/* nodes */}
          <g fill="#A7F3D0" fillOpacity="0.35">
            {points.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={p.r} />
            ))}
          </g>
        </svg>
      </div>

      {/* Brand */}
      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10">
        <a href="#home" className="flex items-center space-x-3 group cursor-pointer">
          <img className="w-12 h-6 duration-300" src={ourlogo}></img>
          <span className="font-bold text-2xl text-slate-200 group-hover:text-blue-400 transition-colors duration-300">
            NaviGuide
          </span>
        </a>
      </div>

      {/* Hero */}
      <div className="text-center p-4 z-10">
        <h1 className="text-5xl md:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-teal-200 animate-fade-in-down">
          NaviGuide
        </h1>
        <p
          className="mt-4 text-lg md:text-2xl text-slate-400 animate-fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >
          Navigate Your World with Confidence and Independence.
        </p>
        <a
          href="#about"
          onClick={handleDiscoverClick}
          className="mt-8 inline-block px-8 py-4 bg-cyan-500 text-slate-900 font-bold rounded-full text-lg hover:bg-cyan-400 hover:scale-105 transform transition-all duration-300 animate-fade-in-up"
          style={{ animationDelay: "1s" }}
        >
          Discover How
        </a>
      </div>

      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down { animation: fade-in-down 1s ease-out forwards; }
        .animate-fade-in-up { animation: fade-in-up 1s ease-out forwards; }

        /* Subtle background pan (very gentle) */
        @keyframes network-pan {
          0%   { transform: translate3d(0,0,0) scale(1); }
          100% { transform: translate3d(-1.5%, -1%, 0) scale(1.01); }
        }
        .network-pan {
          animation: network-pan 40s ease-in-out infinite alternate;
        }

        /* Grid utility */
        .bg-grid-slate-700\\/[0\\.2] {
          background-image:
            linear-gradient(to right, rgba(100,116,139,0.10) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(100,116,139,0.10) 1px, transparent 1px);
          background-size: 2rem 2rem;
        }
      `}</style>
    </header>
  );
};

export default Header;
