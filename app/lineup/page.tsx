"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navigation from "@/components/Navigation";
import { speakers } from "@/lib/siteData";

// All names for the circular layout
const allNames = [
  ...speakers.map((s) => s.name),
  "Floralla",
  "Estudio Redondo",
  "HMOZ",
  "Valentina Priore",
  "Paula Lago",
  "Mariale Ariceta",
  "Felipe Reyno",
  "Camila Gianello",
  "Círculo de Creativas",
  "Agus Trovato",
  "Gogoko",
  "Hmnz",
  "USER",
  "Sagrado Estudio",
  "Inés Oñi",
  "Flor Labanca",
];

export default function LineupPage() {
  const [activeIndex, setActiveIndex] = useState(11); // Default to Forma Podcast

  const namePositions = useMemo(() => {
    const total = allNames.length;
    const cx = 50; // center percentage
    const cy = 50;
    const rx = 42; // horizontal radius percentage
    const ry = 42; // vertical radius percentage

    return allNames.map((name, i) => {
      const angle = (i / total) * 2 * Math.PI - Math.PI / 2;
      const x = cx + rx * Math.cos(angle);
      const y = cy + ry * Math.sin(angle);
      const rotation = (angle * 180) / Math.PI + 90;

      return { name, x, y, rotation, index: i };
    });
  }, []);

  const activeSpeaker = allNames[activeIndex];

  return (
    <main>
      <Navigation />

      <section className="circular-lineup">
        <div className="circular-text-wrapper">
          {/* Names arranged in ellipse */}
          {namePositions.map((pos) => (
            <motion.div
              key={pos.name}
              className={`circular-name ${pos.index === activeIndex ? "active" : ""}`}
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: `translate(-50%, -50%) rotate(${pos.rotation}deg)`,
                transformOrigin: "center center",
              }}
              onClick={() => setActiveIndex(pos.index)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: pos.index * 0.03 }}
              whileHover={{ scale: 1.15 }}
            >
              {pos.name}
            </motion.div>
          ))}

          {/* Center featured speaker */}
          <div className="circular-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpeaker}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                {/* Photo placeholder */}
                <div
                  className="circular-center-photo"
                  style={{
                    background: `linear-gradient(135deg, #94a3b8, #64748b)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto",
                  }}
                >
                  <div style={{
                    width: "40%", height: "30%",
                    borderRadius: "50%",
                    background: "rgba(245, 240, 232, 0.3)",
                    marginBottom: "-20%",
                  }} />
                </div>
                <h2 className="circular-center-name">{activeSpeaker}</h2>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}
