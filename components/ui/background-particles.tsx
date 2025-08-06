"use client"

import { useCallback } from "react"
import Particles from "react-tsparticles"
import { loadFull } from "tsparticles"
import type { Engine } from "tsparticles-engine"
import { useTheme } from "./theme-provider"

export default function BackgroundParticles() {
  const { theme } = useTheme()

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine)
  }, [])

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        background: {
          color: {
            value: "transparent",
          },
        },
        fpsLimit: 120,
        interactivity: {
          events: {
            onClick: {
              enable: true,
              mode: "push",
            },
            onHover: {
              enable: true,
              mode: "repulse",
            },
            resize: true,
          },
          modes: {
            push: {
              quantity: 4,
            },
            repulse: {
              distance: 200,
              duration: 0.4,
            },
          },
        },
        particles: {
          color: {
            value: theme === "midnight" ? ["#3b82f6", "#1d4ed8", "#60a5fa"] : ["#6b7280", "#4b5563", "#9ca3af"],
          },
          links: {
            color: theme === "midnight" ? "#3b82f6" : "#6b7280",
            distance: 150,
            enable: true,
            opacity: theme === "midnight" ? 0.3 : 0.2,
            width: 1,
          },
          collisions: {
            enable: true,
          },
          move: {
            direction: "none",
            enable: true,
            outModes: {
              default: "bounce",
            },
            random: false,
            speed: 0.5,
            straight: false,
            attract: {
              enable: true,
              rotateX: 600,
              rotateY: 1200,
            },
          },
          number: {
            density: {
              enable: true,
              area: 800,
            },
            value: 80,
          },
          opacity: {
            value: theme === "midnight" ? 0.6 : 0.4,
            random: {
              enable: true,
              minimumValue: 0.1,
            },
            animation: {
              enable: true,
              speed: 1,
              minimumValue: 0.1,
              sync: false,
            },
          },
          shape: {
            type: ["circle", "triangle", "polygon"],
            options: {
              polygon: {
                sides: 6,
              },
            },
          },
          size: {
            value: { min: 1, max: 4 },
            random: {
              enable: true,
              minimumValue: 1,
            },
            animation: {
              enable: true,
              speed: 2,
              minimumValue: 0.5,
              sync: false,
            },
          },
          rotate: {
            value: 0,
            random: {
              enable: true,
              minimumValue: 0,
            },
            direction: "clockwise",
            animation: {
              enable: true,
              speed: 5,
              sync: false,
            },
          },
          // 3D Effect properties
          zIndex: {
            value: { min: -10, max: 10 },
            opacityRate: 0.5,
            sizeRate: 0.5,
            velocityRate: 0.5,
          },
        },
        detectRetina: true,
        // 3D Motion effects
        motion: {
          disable: false,
          reduce: {
            factor: 4,
            value: true,
          },
        },
        // Advanced 3D configurations
        themes: [
          {
            name: "midnight",
            default: {
              auto: theme === "midnight",
            },
            options: {
              particles: {
                color: {
                  value: ["#3b82f6", "#1d4ed8", "#60a5fa", "#2563eb"],
                },
                links: {
                  color: "#3b82f6",
                  opacity: 0.4,
                },
                opacity: {
                  value: 0.7,
                },
              },
            },
          },
          {
            name: "dark",
            default: {
              auto: theme === "dark",
            },
            options: {
              particles: {
                color: {
                  value: ["#6b7280", "#4b5563", "#9ca3af", "#374151"],
                },
                links: {
                  color: "#6b7280",
                  opacity: 0.2,
                },
                opacity: {
                  value: 0.4,
                },
              },
            },
          },
        ],
      }}
    />
  )
}
