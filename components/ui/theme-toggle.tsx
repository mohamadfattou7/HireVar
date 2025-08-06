"use client"

import { motion } from "framer-motion"
import { Moon, Palette } from "lucide-react"
import { useTheme } from "./theme-provider"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className={`relative w-16 h-8 rounded-full p-1 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${
        theme === "midnight"
          ? "bg-gradient-to-r from-blue-600 to-blue-700 focus:ring-blue-500"
          : "bg-gray-700 focus:ring-gray-500"
      }`}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className={`w-6 h-6 rounded-full shadow-lg flex items-center justify-center transition-all duration-500 ${
          theme === "midnight" ? "bg-white text-blue-600" : "bg-gray-300 text-gray-700"
        }`}
        animate={{
          x: theme === "midnight" ? 32 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 30,
        }}
      >
        <motion.div animate={{ rotate: theme === "midnight" ? 360 : 0 }} transition={{ duration: 0.5 }}>
          {theme === "midnight" ? <Palette className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
        </motion.div>
      </motion.div>

      {/* Background animation */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{
          background:
            theme === "midnight"
              ? "linear-gradient(45deg, #3b82f6, #1d4ed8)"
              : "linear-gradient(45deg, #374151, #1f2937)",
        }}
        transition={{ duration: 0.5 }}
      />

      {/* Glow effect */}
      <motion.div
        className={`absolute inset-0 rounded-full transition-all duration-500 ${
          theme === "midnight" ? "shadow-lg shadow-blue-500/50" : "shadow-lg shadow-gray-500/20"
        }`}
        animate={{
          boxShadow: theme === "midnight" ? "0 0 20px rgba(59, 130, 246, 0.5)" : "0 0 10px rgba(107, 114, 128, 0.2)",
        }}
        transition={{ duration: 0.5 }}
      />
    </motion.button>
  )
}
