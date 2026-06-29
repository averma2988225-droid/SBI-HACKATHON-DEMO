"use client";

import { motion } from "framer-motion";
import { sponsorsTier1, sponsorsTier2 } from "@/lib/siteData";

export default function SponsorsSection() {
  const allSponsors = [...sponsorsTier1, ...sponsorsTier2];

  return (
    <section className="sponsors-section">
      <motion.h2
        className="sponsors-title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        Socios y
        <br />
        Auspiciantes
      </motion.h2>

      <motion.div
        className="sponsors-grid"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {allSponsors.map((sponsor, i) => (
          <motion.div
            key={sponsor}
            className="sponsor-cell"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
          >
            <span>{sponsor}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
