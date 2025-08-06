"use client"

import type React from "react"
import { motion } from "framer-motion"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, User, Send, CheckCircle } from "lucide-react"
import { useTheme } from "./theme-provider"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export function ContactSection() {
  const { theme } = useTheme()
  const [formData, setFormData] = useState({ name: "", email: "" })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        throw new Error("Failed to submit form")
      }

      setIsSubmitted(true)
      setFormData({ name: "", email: "" })

      setTimeout(() => {
        setIsSubmitted(false)
      }, 5000)
    } catch (error) {
      console.error("Submission error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <section
      id="contact"
      className={`py-20 px-6 transition-all duration-1000 ${
        theme === "midnight" ? "bg-blue-900/20" : "bg-gray-900/30"
      }`}
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div {...fadeInUp} className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Ready to revolutionize your hiring process? Contact us to learn more about HireVar&apos;s AI interviewing
            solutions.
          </p>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: 0.2 }} className="max-w-2xl mx-auto relative">
          <Card
            className={`transition-all duration-700 ${
              theme === "midnight"
                ? "bg-blue-900/40 border-blue-700/50 backdrop-blur-sm"
                : "bg-gray-800/60 border-gray-700/50 backdrop-blur-sm"
            }`}
          >
            <CardContent className="p-8">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name Field */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-300 flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        Full Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 ${
                          theme === "midnight"
                            ? "bg-blue-950/50 border border-blue-700/50 text-white placeholder-blue-300/50 focus:ring-blue-500 focus:border-blue-500"
                            : "bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                        }`}
                        placeholder="Enter your full name"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-300 flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={`w-full px-4 py-3 rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 ${
                          theme === "midnight"
                            ? "bg-blue-950/50 border border-blue-700/50 text-white placeholder-blue-300/50 focus:ring-blue-500 focus:border-blue-500"
                            : "bg-gray-900/50 border border-gray-600/50 text-white placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500"
                        }`}
                        placeholder="Enter your email address"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="pt-4">
                    <Button
                      type="submit"
                      disabled={isLoading || !formData.name || !formData.email}
                      className={`w-full py-4 text-lg font-semibold transition-all duration-500 ${
                        theme === "midnight"
                          ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                          : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                      } disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Sending...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <Send className="w-5 h-5 mr-2" />
                          Send Message
                        </div>
                      )}
                    </Button>
                  </motion.div>
                </form>
              ) : (
                <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`text-center py-8 px-6 rounded-2xl shadow-xl w-full max-w-sm transition-all ${
                      theme === "midnight" ? "bg-blue-950 text-white" : "bg-gray-800 text-white"
                    }`}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                    <p className="text-gray-400 mb-4">
                      Thank you for your interest in HireVar. We&apos;ll get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition-all"
                    >
                      Close
                    </button>
                  </motion.div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <motion.div {...fadeInUp} transition={{ delay: 0.4 }} className="mt-12 text-center">
            <div className="text-center">
              <div className="text-gray-400 text-sm uppercase tracking-wide mb-2">Email</div>
              <div className="text-white">contact@hirevar.com</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

