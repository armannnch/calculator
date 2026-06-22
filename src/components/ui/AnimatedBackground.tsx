"use client";

import { motion } from "framer-motion";

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Primary blob - blue */}
      <motion.div
        className="absolute rounded-full opacity-20 blur-3xl"
        style={{
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(96,165,250,0.8) 0%, rgba(59,130,246,0.4) 50%, transparent 70%)",
          top: "-200px",
          left: "-100px",
        }}
        animate={{
          x: [0, 80, -40, 60, 0],
          y: [0, 60, -30, 80, 0],
          scale: [1, 1.1, 0.95, 1.05, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Secondary blob - purple */}
      <motion.div
        className="absolute rounded-full opacity-15 blur-3xl"
        style={{
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(168,85,247,0.8) 0%, rgba(147,51,234,0.4) 50%, transparent 70%)",
          top: "30%",
          right: "-150px",
        }}
        animate={{
          x: [0, -60, 40, -80, 0],
          y: [0, -40, 60, -20, 0],
          scale: [1, 0.9, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5,
        }}
      />

      {/* Tertiary blob - cyan */}
      <motion.div
        className="absolute rounded-full opacity-10 blur-3xl"
        style={{
          width: "400px",
          height: "400px",
          background:
            "radial-gradient(circle, rgba(34,211,238,0.8) 0%, rgba(6,182,212,0.4) 50%, transparent 70%)",
          bottom: "10%",
          left: "30%",
        }}
        animate={{
          x: [0, 50, -30, 70, 0],
          y: [0, -50, 30, -70, 0],
          scale: [1, 1.15, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 10,
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}
