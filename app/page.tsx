"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bot, Clock, Users, CheckCircle, ArrowRight, Zap, Shield, BarChart3, ChevronRight } from 'lucide-react'
import { ThemeProvider, useTheme } from "@/components/ui/theme-provider"
import { ThemeToggle } from "@/components/ui/theme-toggle"
import { EnhancedBackground } from "@/components/ui/enhanced-background"
import { ContactSection } from "@/components/ui/contact-section"
import Image from "next/image"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleOnHover = {
  whileHover: { scale: 1.05 },
  whileTap: { scale: 0.95 },
}

export default function LandingPage() {
  return (
    <ThemeProvider>
      <LandingPageContent />
    </ThemeProvider>
  )
}

function LandingPageContent() {
  const { theme } = useTheme()

  return (
    <div
      className={`min-h-screen transition-all duration-1000 ease-in-out ${
        theme === "midnight" ? "bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900" : "bg-gray-950"
      } text-white overflow-hidden`}
    >
      <EnhancedBackground />
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${
          theme === "midnight" ? "bg-blue-950/80 border-blue-800" : "bg-gray-950/80 border-gray-800"
        } backdrop-blur-md border-b`}
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Image
              src="/images/hirevar-logo.jpg"
              alt="HireVar Logo"
              width={320}
              height={100}
              className="h-20 w-auto object-contain"
              style={{
                mixBlendMode: 'screen',
                filter: 'brightness(1.2) contrast(1.1)'
              }}
              priority
            />
          </div>
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-300 hover:text-white transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">
              How it Works
            </a>
            <ThemeToggle />
            <Button
              variant="outline"
              className={`transition-all duration-500 bg-transparent ${
                theme === "midnight"
                  ? "border-blue-500 text-blue-300 hover:bg-blue-600 hover:text-white"
                  : "border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white"
              }`}
            >
              Sign In
            </Button>
            <Button
              className={`transition-all duration-500 ${
                theme === "midnight"
                  ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                  : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              }`}
            >
              Get Started
            </Button>
          </nav>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Badge className="bg-blue-900/50 text-blue-300 border-blue-700 mb-6">
              <Zap className="w-4 h-4 mr-2" />
              AI-Powered Interviewing
            </Badge>
          </motion.div>

          <motion.h1
            {...fadeInUp}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-blue-300 bg-clip-text text-transparent"
          >
            Revolutionize Your
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              Hiring Process
            </span>
          </motion.h1>

          <motion.p
            {...fadeInUp}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            HireVar&apos;s AI auto interviewer conducts intelligent, unbiased interviews 24/7. Screen candidates faster,
            reduce hiring costs, and find the perfect fit for your team.
          </motion.p>

          <motion.div
            {...fadeInUp}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <motion.div {...scaleOnHover}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg px-8 py-3"
              >
                Sign up for Open Beta
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className={`py-20 px-6 transition-all duration-1000 ${
          theme === "midnight" ? "bg-blue-900/30" : "bg-gray-900/50"
        }`}
      >
        <div className="container mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Powerful AI Features</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Advanced AI technology that understands context, evaluates responses, and provides detailed insights
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Bot,
                title: "Intelligent Conversations",
                description: "AI conducts natural, contextual interviews that adapt to candidate responses",
              },
              {
                icon: BarChart3,
                title: "Real-time Analytics",
                description: "Get instant insights on candidate performance and skill assessments",
              },
              {
                icon: Shield,
                title: "Bias-Free Evaluation",
                description: "Eliminate unconscious bias with objective, data-driven candidate assessment",
              },
              {
                icon: Clock,
                title: "24/7 Availability",
                description: "Interview candidates anytime, anywhere, across different time zones",
              },
              {
                icon: CheckCircle,
                title: "Custom Scoring",
                description: "Tailored evaluation criteria based on your specific job requirements",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Share results and collaborate with your hiring team seamlessly",
              },
            ].map((feature, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card
                  className={`transition-all duration-700 h-full ${
                    theme === "midnight"
                      ? "bg-blue-900/30 border-blue-700 hover:border-blue-500/70 hover:bg-blue-800/40"
                      : "bg-gray-800/50 border-gray-700 hover:border-blue-600/50 hover:bg-gray-700/60"
                  }`}
                >
                  <CardContent className="p-6">
                    <div
                      className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 transition-all duration-500 ${
                        theme === "midnight"
                          ? "bg-gradient-to-r from-blue-500 to-blue-600"
                          : "bg-gradient-to-r from-blue-600 to-blue-700"
                      }`}
                    >
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-white">{feature.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="container mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How HireVar Works</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Simple setup, powerful results. Get started in minutes and transform your hiring process
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              {
                step: "01",
                title: "Setup Interview",
                description: "Define job requirements, create custom questions, and set evaluation criteria",
              },
              {
                step: "02",
                title: "AI Conducts Interview",
                description: "Candidates interact with our AI interviewer in natural conversation",
              },
              {
                step: "03",
                title: "Get Results",
                description: "Receive detailed analysis, scores, and recommendations for each candidate",
              },
            ].map((step, index) => (
              <motion.div key={index} variants={fadeInUp} className="text-center">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-10 left-1/2 w-full h-0.5 bg-gradient-to-r from-blue-600 to-blue-700 transform translate-x-10" />
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-white">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        className={`py-20 px-6 transition-all duration-1000 ${
          theme === "midnight"
            ? "bg-gradient-to-r from-blue-800/30 to-blue-700/30"
            : "bg-gradient-to-r from-blue-900/20 to-blue-800/20"
        }`}
      >
        <div className="container mx-auto text-center">
          <motion.div {...fadeInUp} className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Hiring?</h2>
            <p className="text-xl text-gray-300 mb-8">
              Join thousands of companies already using HireVar to find the best talent faster and more efficiently.
            </p>
            <motion.div {...scaleOnHover}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg px-12 py-4"
              >
                Sign up for Open Beta
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
            <p className="text-sm text-gray-400 mt-4">No credit card required • 14-day free trial</p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer
        className={`py-12 px-6 transition-all duration-700 border-t ${
          theme === "midnight" ? "bg-blue-950 border-blue-800" : "bg-gray-900 border-gray-800"
        }`}
      >
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="flex flex-col">
                <Image
                  src="/images/hirevar-logo.jpg"
                  alt="HireVar Logo"
                  width={260}
                  height={80}
                  className="h-16 w-auto object-contain mb-1"
                  style={{
                    mixBlendMode: 'screen',
                    filter: 'brightness(1.2) contrast(1.1)'
                  }}
                />
                <span className="text-xs text-gray-500">Powered by PortalVar</span>
              </div>
            </div>
            <div className="flex space-x-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Terms
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Support
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2024 HireVar. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}


