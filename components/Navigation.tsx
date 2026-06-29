"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import FlowerSVG from "./FlowerSVG";

const navItems = [
  { label: "INICIO", href: "#inicio" },
  { label: "LINEUP", href: "#lineup" },
  { label: "CRONOGRAMA", href: "#cronograma" },
  { label: "CONTACTO", href: "#contacto" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        className={`nav-wrapper ${scrolled ? "scrolled" : ""}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link href="/" className="nav-logo" style={{ textDecoration: "none" }}>
          <AnimatePresence mode="wait">
            {scrolled ? (
              <motion.span
                key="short"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                spr1cl
              </motion.span>
            ) : (
              <motion.span
                key="full"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                superlocal
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.label}>
              <a href={item.href} className="nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </motion.nav>

      {/* Floating CTA Button */}
      <motion.a
        href="#reservar"
        className="nav-cta"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <span className="cta-icon">
          <FlowerSVG size={32} />
        </span>
        <span>RESERVAR ACTIVIDADES</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      </motion.a>
    </>
  );
}
