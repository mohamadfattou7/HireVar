"use client"

import { motion } from "framer-motion"
import { useTheme } from "./theme-provider"

export function AnimatedBackground() {
  const { theme } = useTheme()

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Floating orbs */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full opacity-20 transition-all duration-1000 ${
            theme === "midnight"
              ? "bg-gradient-to-r from-blue-400 to-blue-600"
              : "bg-gradient-to-r from-gray-600 to-gray-800"
          }`}
          style={{
            width: Math.random() * 300 + 100,
            height: Math.random() * 300 + 100,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 20 - 10],
            y: [0, Math.random() * 20 - 10],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Grid pattern */}
      <motion.div
        className={`absolute inset-0 opacity-5 transition-all duration-1000`}
        style={{
          backgroundImage:
            theme === "midnight"
              ? `radial-gradient(circle at 1px 1px, rgb(59 130 246) 1px, transparent 0)`
              : `radial-gradient(circle at 1px 1px, rgb(107 114 128) 1px, transparent 0)`,
          backgroundSize: "50px 50px",
        }}
        animate={{
          backgroundPosition: ["0px 0px", "50px 50px"],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
      />
    </div>
  )
}
