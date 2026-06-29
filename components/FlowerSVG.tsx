"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function FlowerSVG({ size = 600, className = "" }: { size?: number; className?: string }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render a placeholder with same dimensions during SSR to avoid layout shift
    return (
      <div
        className={className}
        style={{ width: size, height: size }}
        aria-hidden="true"
      />
    );
  }

  const petals = 6;
  const petalRadius = Math.round(size * 0.22);
  const centerDist = Math.round(size * 0.26);
  const centerRadius = Math.round(size * 0.09);
  const rays = 36;
  const half = Math.round(size / 2);

  const petalPositions = Array.from({ length: petals }).map((_, i) => {
    const angle = (i * 360) / petals - 90;
    const rad = (angle * Math.PI) / 180;
    return {
      cx: Math.round(half + Math.cos(rad) * centerDist),
      cy: Math.round(half + Math.sin(rad) * centerDist),
    };
  });

  const computeRay = (i: number, inner: number, outer: number, spread: number) => {
    const angle = (i * 360) / rays;
    const rad = (angle * Math.PI) / 180;
    const leftAngle = ((angle - spread) * Math.PI) / 180;
    const rightAngle = ((angle + spread) * Math.PI) / 180;
    return `${Math.round(half + Math.cos(rad) * outer)},${Math.round(half + Math.sin(rad) * outer)} ${Math.round(half + Math.cos(leftAngle) * inner)},${Math.round(half + Math.sin(leftAngle) * inner)} ${Math.round(half + Math.cos(rightAngle) * inner)},${Math.round(half + Math.sin(rightAngle) * inner)}`;
  };

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      initial={{ scale: 0.8, opacity: 0, rotate: -30 }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <defs>
        <clipPath id={`flower-clip-${size}`}>
          {petalPositions.map((pos, i) => (
            <circle key={i} cx={pos.cx} cy={pos.cy} r={petalRadius} />
          ))}
        </clipPath>
      </defs>

      {/* Cream petals */}
      {petalPositions.map((pos, i) => (
        <motion.circle
          key={`p-${i}`}
          cx={pos.cx}
          cy={pos.cy}
          r={petalRadius}
          fill="#F5F0E8"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 * i, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}

      {/* Orange rays */}
      {Array.from({ length: rays }).map((_, i) => (
        <motion.polygon
          key={`or-${i}`}
          points={computeRay(i, Math.round(centerRadius * 1.1), Math.round(size * 0.42), (360 / rays) * 0.25)}
          fill="#E8850C"
          clipPath={`url(#flower-clip-${size})`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.6 + 0.02 * i }}
        />
      ))}

      {/* Dark rays */}
      {Array.from({ length: rays }).map((_, i) => (
        <polygon
          key={`dr-${i}`}
          points={computeRay(i, Math.round(centerRadius * 0.95), Math.round(size * 0.38), (360 / rays) * 0.12)}
          fill="#3A2506"
          clipPath={`url(#flower-clip-${size})`}
        />
      ))}

      {/* Center */}
      <circle cx={half} cy={half} r={centerRadius} fill="#F5F0E8" />
    </motion.svg>
  );
}
