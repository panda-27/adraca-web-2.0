"use client";

import { GlassCard, GradientButton, Navbar } from "@/components";
import { motion } from "framer-motion";
import { Sparkles, Zap, Rocket, Shield, Globe, Atom } from "lucide-react";

// Premium bezier curve for smooth, weighted animations
const premiumEase = [0.25, 0.1, 0.25, 1.0];

// Stagger configuration for sequential reveals
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const fadeUpVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: premiumEase },
  },
};

// Scroll-triggered animation variant
const scrollReveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: premiumEase },
  },
};

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section with Staggered Reveal */}
      <main className="min-h-screen bg-background pt-32 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content with Stagger */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="text-center mb-16"
          >
            {/* Headline - First to appear */}
            <motion.h1
              variants={fadeUpVariant}
              className="text-6xl md:text-7xl font-bold text-slate-800 mb-6"
            >
              Beyond Generation.{" "}
              <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                Designed for Action.
              </span>
            </motion.h1>

            {/* Subtext - Second */}
            <motion.p
              variants={fadeUpVariant}
              className="text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto mb-8"
            >
              We don't just generate insights; we engineer Agentic AI that
              executes complex workflows. Move your enterprise from passive data
              to autonomous performance.
            </motion.p>

            {/* CTA Buttons - Third */}
            <motion.div
              variants={fadeUpVariant}
              className="flex gap-4 justify-center flex-wrap"
            >
              <GradientButton size="lg">
                Explore Sovereign Solutions
              </GradientButton>
              <GradientButton
                size="lg"
                className="!bg-white/60 !text-slate-800 hover:!bg-white/80"
              >
                Enter The Lab
              </GradientButton>
            </motion.div>
          </motion.div>

          {/* The "Adraca Difference" - Scroll Reveal */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollReveal}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-slate-800 mb-3">
              The Adraca Difference
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Three pillars that define our approach to enterprise AI
            </p>
          </motion.div>

          {/* Value Pillars with Cascading Animation */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-6 mb-16"
          >
            <motion.div variants={fadeUpVariant}>
              <GlassCard className="p-8 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Atom className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  Engineering Rigor
                </h3>
                <p className="text-slate-600">
                  Moving beyond 'Strategy & PoC' to industrial-grade, agentic
                  deployment.
                </p>
              </GlassCard>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <GlassCard className="p-8 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  Sovereign Intelligence
                </h3>
                <p className="text-slate-600">
                  Architecting secure data fabrics for the US, Europe, and India
                  that respect borders.
                </p>
              </GlassCard>
            </motion.div>

            <motion.div variants={fadeUpVariant}>
              <GlassCard className="p-8 group">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  Agentic Workflows
                </h3>
                <p className="text-slate-600">
                  Autonomous systems that take action, not just generate text.
                </p>
              </GlassCard>
            </motion.div>
          </motion.div>

          {/* Feature Showcase with Scroll Reveal */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollReveal}
          >
            <GlassCard className="p-12 group">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-glass bg-gradient-to-r from-azure to-electric flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Rocket className="w-10 h-10 text-white" />
                  </div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-3xl font-bold text-slate-800 mb-4">
                    Ready to Transform Your Enterprise?
                  </h2>
                  <p className="text-slate-600 text-lg mb-6">
                    Discover how Adraca's sovereign intelligence solutions can
                    power your autonomous workflows and drive measurable business
                    outcomes.
                  </p>
                  <GradientButton>Schedule a Strategic Review</GradientButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Footer Spacing */}
          <div className="h-24" />
        </div>
      </main>
    </>
  );
}
