"use client";

import { motion } from "framer-motion";

const photos = [
  {
    alt: "Design exhibition with colorful objects",
    gradient: "linear-gradient(135deg, #E8850C 0%, #C06C00 50%, #F5F0E8 100%)",
    overlayText: "",
  },
  {
    alt: "Conference crowd in industrial venue",
    gradient: "linear-gradient(135deg, #3A2506 0%, #5C3D0A 50%, #7A5520 100%)",
    overlayText: "",
  },
  {
    alt: "Networking between designers",
    gradient: "linear-gradient(135deg, #5C3D0A 0%, #C4BEB5 50%, #F5F0E8 100%)",
    overlayText: "",
  },
];

export default function PhotoGallery() {
  return (
    <motion.section
      className="photo-gallery"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      {photos.map((photo, i) => (
        <motion.div
          key={i}
          className="photo-gallery-item"
          initial={{ opacity: 0, scale: 1.05 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.15 }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              background: photo.gradient,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Decorative shapes to simulate photo content */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
            >
              {i === 0 && (
                <>
                  {/* Shelving/exhibition vibe */}
                  <div style={{
                    position: "absolute", width: "70%", height: "80%",
                    display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "repeat(3, 1fr)",
                    gap: "3px", opacity: 0.15,
                  }}>
                    {Array.from({ length: 12 }).map((_, j) => (
                      <div key={j} style={{
                        background: ["#E8850C", "#2563EB", "#F5F0E8", "#3A2506", "#16a34a", "#C4BEB5"][j % 6],
                        borderRadius: j % 3 === 0 ? "50%" : "4px",
                      }} />
                    ))}
                  </div>
                  <svg width="120" height="120" viewBox="0 0 120 120" style={{ opacity: 0.3, zIndex: 1 }}>
                    <circle cx="60" cy="60" r="55" fill="none" stroke="#F5F0E8" strokeWidth="3" />
                    <circle cx="60" cy="60" r="35" fill="#E8850C" />
                    <circle cx="60" cy="60" r="18" fill="#1A1A1A" />
                    <circle cx="60" cy="60" r="8" fill="#F5F0E8" />
                  </svg>
                </>
              )}
              {i === 1 && (
                <>
                  {/* Crowd dots */}
                  <div style={{
                    position: "absolute", inset: 0,
                    display: "flex", flexWrap: "wrap", alignContent: "end",
                    padding: "20%", gap: "8px", opacity: 0.2,
                  }}>
                    {Array.from({ length: 30 }).map((_, j) => (
                      <div key={j} style={{
                        width: "12px", height: "18px",
                        background: "#F5F0E8",
                        borderRadius: "6px 6px 2px 2px",
                      }} />
                    ))}
                  </div>
                  <div style={{
                    position: "absolute", top: "15%", left: "30%", right: "30%",
                    display: "flex", justifyContent: "space-between", opacity: 0.15,
                  }}>
                    {[1, 2, 3].map((j) => (
                      <div key={j} style={{
                        width: "8px", height: "60%",
                        background: "#F5F0E8", borderRadius: "4px",
                      }} />
                    ))}
                  </div>
                </>
              )}
              {i === 2 && (
                <>
                  {/* People silhouettes */}
                  <div style={{ display: "flex", gap: "30px", opacity: 0.2 }}>
                    {[1, 2].map((j) => (
                      <div key={j} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#F5F0E8" }} />
                        <div style={{ width: "50px", height: "70px", borderRadius: "25px 25px 4px 4px", background: j === 1 ? "#F5F0E8" : "#C4BEB5", marginTop: "4px" }} />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </motion.section>
  );
}
