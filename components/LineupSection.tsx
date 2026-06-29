"use client";

import { motion } from "framer-motion";
import { speakers } from "@/lib/siteData";

const speakerColors = [
  "linear-gradient(135deg, #94a3b8 0%, #cbd5e1 100%)",
  "linear-gradient(135deg, #a8a29e 0%, #d6d3d1 100%)",
  "linear-gradient(135deg, #9ca3af 0%, #d1d5db 100%)",
  "linear-gradient(135deg, #a1a1aa 0%, #d4d4d8 100%)",
  "linear-gradient(135deg, #78716c 0%, #a8a29e 100%)",
  "linear-gradient(135deg, #6b7280 0%, #9ca3af 100%)",
  "linear-gradient(135deg, #71717a 0%, #a1a1aa 100%)",
  "linear-gradient(135deg, #737373 0%, #a3a3a3 100%)",
  "linear-gradient(135deg, #64748b 0%, #94a3b8 100%)",
  "linear-gradient(135deg, #525252 0%, #737373 100%)",
  "linear-gradient(135deg, #57534e 0%, #78716c 100%)",
  "linear-gradient(135deg, #44403c 0%, #57534e 100%)",
];

function SpeakerAvatar({ index }: { index: number }) {
  const initials = speakers[index].name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("");

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: speakerColors[index % speakerColors.length],
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      {/* Silhouette shape */}
      <div
        style={{
          width: "35%",
          height: "25%",
          borderRadius: "50%",
          background: "rgba(245, 240, 232, 0.25)",
          marginBottom: "4%",
        }}
      />
      <div
        style={{
          width: "50%",
          height: "30%",
          borderRadius: "40% 40% 0 0",
          background: "rgba(245, 240, 232, 0.15)",
        }}
      />
      <span
        style={{
          position: "absolute",
          bottom: "15%",
          fontSize: "24px",
          fontWeight: 600,
          color: "rgba(245, 240, 232, 0.4)",
          fontFamily: "var(--font-serif)",
          letterSpacing: "0.05em",
        }}
      >
        {initials}
      </span>
    </div>
  );
}

export default function LineupSection() {
  return (
    <section id="lineup" className="lineup-section">
      <div className="lineup-header">
        <motion.h2
          className="lineup-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          Line up
        </motion.h2>

        <motion.span
          className="lineup-year"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          2025
        </motion.span>

        <motion.p
          className="lineup-description"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Nuestro lineup reúne voces influyentes y diversas: líderes creativos,
          visionarios del diseño y expertos en innovación que compartirán ideas,
          procesos y experiencias únicas para inspirar la próxima generación de
          proyectos.
        </motion.p>
      </div>

      <div className="speaker-grid">
        {speakers.map((speaker, i) => (
          <motion.div
            key={speaker.name}
            className="speaker-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
          >
            <div className="speaker-photo">
              <SpeakerAvatar index={i} />
            </div>
            <p className="speaker-name">{speaker.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
