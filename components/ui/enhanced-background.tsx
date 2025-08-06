"use client"

import { motion } from "framer-motion"
import { useTheme } from "./theme-provider"
import BackgroundParticles from "./background-particles"

export function EnhancedBackground() {
  const { theme } = useTheme()

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* TSParticles 3D Background */}
      <BackgroundParticles />

      {/* Enhanced floating orbs with 3D effect */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full transition-all duration-1000 ${
            theme === "midnight"
              ? "bg-gradient-to-r from-blue-400/20 to-blue-600/30"
              : "bg-gradient-to-r from-gray-600/20 to-gray-800/30"
          }`}
          style={{
            width: Math.random() * 200 + 50,
            height: Math.random() * 200 + 50,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            filter: `blur(${Math.random() * 3 + 1}px)`,
            transform: `translateZ(${Math.random() * 100 - 50}px)`,
          }}
          animate={{
            x: [0, Math.random() * 30 - 15],
            y: [0, Math.random() * 30 - 15],
            scale: [1, 1.1, 1],
            rotateX: [0, 360],
            rotateY: [0, 180],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}

      {/* 3D Grid pattern with depth */}
      <motion.div
        className={`absolute inset-0 opacity-5 transition-all duration-1000`}
        style={{
          backgroundImage:
            theme === "midnight"
              ? `radial-gradient(circle at 1px 1px, rgb(59 130 246) 1px, transparent 0)`
              : `radial-gradient(circle at 1px 1px, rgb(107 114 128) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
          transform: "perspective(1000px) rotateX(60deg)",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "50px 50px"],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />

      {/* Ambient light effects */}
      <motion.div
        className={`absolute inset-0 transition-all duration-1000 ${
          theme === "midnight"
            ? "bg-gradient-radial from-blue-900/10 via-transparent to-transparent"
            : "bg-gradient-radial from-gray-800/10 via-transparent to-transparent"
        }`}
        animate={{
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
