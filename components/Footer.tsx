"use client";

import { motion } from "framer-motion";
import { socialLinks, pressLinks } from "@/lib/siteData";

function StarburstBadge() {
  const points = 24;
  const outerR = 55;
  const innerR = 42;
  const cx = 60;
  const cy = 60;

  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = Math.round((cx + Math.cos(angle) * r) * 100) / 100;
    const y = Math.round((cy + Math.sin(angle) * r) * 100) / 100;
    d += `${i === 0 ? "M" : "L"}${x},${y}`;
  }
  d += "Z";

  return (
    <svg width="120" height="120" viewBox="0 0 120 120" suppressHydrationWarning>
      <path d={d} fill="#2563EB" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contacto" className="site-footer">
      <div className="footer-inner">
        <motion.div
          className="footer-columns"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Social */}
          <div>
            <h3 className="footer-col-title">REDES</h3>
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Press */}
          <div>
            <h3 className="footer-col-title">PRENSA</h3>
            {pressLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="footer-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p className="footer-contact-text">
              Comunicate si tenés un proyecto o buscas una colaboración o ¡para
              saludar!
            </p>
            <a href="mailto:contacto@superlocal.design" className="footer-email">
              contacto@superlocal.design
            </a>
          </div>
        </motion.div>

        {/* Giant text + badge */}
        <motion.div
          className="footer-big-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <span>OCT.</span>
          <br />
          <span>URUGUAY</span>

          <motion.div
            className="footer-badge"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <StarburstBadge />
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
