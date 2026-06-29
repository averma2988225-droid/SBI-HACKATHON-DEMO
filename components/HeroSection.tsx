"use client";

import { motion } from "framer-motion";
import FlowerSVG from "./FlowerSVG";

export default function HeroSection() {
  return (
    <section id="inicio" className="hero-section">
      <div className="hero-flower-wrapper">
        <FlowerSVG size={650} />
      </div>

      <motion.div
        className="hero-tagline"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.0 }}
      >
        LA CONFERENCIA DE DISEÑO
        <br />
        INTERNACIONAL DEL URUGUAY
      </motion.div>
    </section>
  );
}
