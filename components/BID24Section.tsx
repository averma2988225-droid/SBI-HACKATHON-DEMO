"use client";

import { motion } from "framer-motion";
import { bidPartners, organizadores } from "@/lib/siteData";

export default function BID24Section() {
  return (
    <section className="bid-section">
      <motion.h2
        className="bid-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        La BID24 estará presente en el festival Superlocal
      </motion.h2>

      <motion.div
        className="bid-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
      >
        <div />
        <div className="bid-text">
          <p>
            La BID acompañará el programa con una muestra en el Museo de las
            Migraciones que se inaugura y presenta el sábado 18 de octubre.
          </p>
          <p>
            El domingo 19 de octubre a las 17:00 h. José Luis Infanzón nos
            acercará a reflexiones sobre diseño y ciudad a través de su
            experiencia en distintas intervenciones en la ciudad de Madrid.
          </p>
        </div>
      </motion.div>

      {/* Partners */}
      <motion.div
        className="bid-partners"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.25 }}
      >
        <p className="bid-partners-label">Colaborador principal:</p>
        <div className="bid-partners-grid">
          {bidPartners.map((partner) => (
            <div key={partner} className="bid-partner-cell">
              <span>{partner}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Organizers */}
      <motion.div
        className="bid-partners"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.35 }}
      >
        <p className="bid-partners-label">Promueve y organiza:</p>
        <div className="bid-partners-grid">
          {organizadores.map((org) => (
            <div key={org} className="bid-partner-cell">
              <span style={{ fontSize: "clamp(14px, 1.4vw, 20px)", fontWeight: 500 }}>{org}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
