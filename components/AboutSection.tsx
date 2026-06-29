"use client";

import { motion } from "framer-motion";

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function AboutSection() {
  return (
    <section className="about-section">
      <motion.h2
        className="about-heading"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
        variants={fadeUpVariants}
      >
        Reflexionar sobre el rol y la comunidad del diseño nacional e internacional.
      </motion.h2>

      <div className="about-two-col">
        <motion.p
          className="about-tagline"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={1}
          variants={fadeUpVariants}
        >
          La conversación nos une.
        </motion.p>

        <motion.p
          className="about-description"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          custom={2}
          variants={fadeUpVariants}
        >
          Somos un lugar de encuentro para el networking entre diseñadores,
          emprendedores, creativos y empresas dedicadas al rubro que quieran
          generar nuevas alianzas y propuestas y poder posicionar el diseño
          uruguayo más allá de las fronteras.
        </motion.p>
      </div>
    </section>
  );
}
