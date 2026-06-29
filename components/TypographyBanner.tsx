"use client";

import { motion } from "framer-motion";

function GiantS({ fill }: { fill: string }) {
  return (
    <svg viewBox="0 0 400 550" width="90%" height="auto">
      <text
        x="200"
        y="470"
        textAnchor="middle"
        fontFamily="'Instrument Serif', Georgia, serif"
        fontSize="600"
        fontWeight="400"
        fill={fill}
      >
        S
      </text>
    </svg>
  );
}

export default function TypographyBanner() {
  const panels = [
    { bg: "#E8850C", fill: "#3A2506" },
    { bg: "#2563EB", fill: "#3A2506" },
    { bg: "#C4BEB5", fill: "#3A2506" },
    { bg: "#F5F0E8", fill: "#3A2506" },
  ];

  return (
    <motion.section
      className="typo-banner"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8 }}
    >
      {panels.map((panel, i) => (
        <motion.div
          key={i}
          className="typo-panel"
          style={{ background: panel.bg }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
        >
          <GiantS fill={panel.fill} />
        </motion.div>
      ))}
    </motion.section>
  );
}
