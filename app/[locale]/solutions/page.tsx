"use client";

import { GlassCard, GradientButton, Navbar } from "@/components";
import { motion } from "framer-motion";
import { Brain, Database, Scale, Code2 } from "lucide-react";

// Premium bezier curve
const premiumEase = [0.25, 0.1, 0.25, 1.0];

// Stagger configuration
const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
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

const scrollReveal = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: premiumEase },
    },
};

export default function SolutionsPage() {
    const solutions = [
        {
            icon: Brain,
            title: "Agentic AI & Automation",
            description:
                "Cognitive Merchandising and Autonomous Supply Chain Agents.",
        },
        {
            icon: Database,
            title: "Sovereign Data Foundations",
            description:
                "Cross-Border Data Fabrics and Privacy-Enhancing Technologies (PETs).",
        },
        {
            icon: Scale,
            title: "Strategic AI Governance",
            description:
                "EU AI Act Compliance Frameworks and Responsible AI Boards.",
        },
        {
            icon: Code2,
            title: "Enterprise AI Engineering",
            description: "Scalable MLOps and Legacy Modernization for AI.",
        },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-background pt-32 px-4 pb-16">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section with Stagger */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        animate="visible"
                        className="text-center mb-16"
                    >
                        <motion.h1
                            variants={fadeUpVariant}
                            className="text-5xl md:text-6xl font-bold text-slate-800 mb-6"
                        >
                            Our{" "}
                            <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                                Solutions
                            </span>
                        </motion.h1>
                        <motion.p
                            variants={fadeUpVariant}
                            className="text-xl text-slate-600 max-w-3xl mx-auto"
                        >
                            Industrial-grade AI solutions architected for sovereign
                            enterprises. From autonomous workflows to cross-border data
                            governance.
                        </motion.p>
                    </motion.div>

                    {/* Solutions Grid with Cascading Animation */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid md:grid-cols-2 gap-6"
                    >
                        {solutions.map((solution) => {
                            const Icon = solution.icon;
                            return (
                                <motion.div key={solution.title} variants={fadeUpVariant}>
                                    <GlassCard className="p-8 h-full group">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                            <Icon className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-800 mb-3">
                                            {solution.title}
                                        </h3>
                                        <p className="text-slate-600">{solution.description}</p>
                                    </GlassCard>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* CTA Section with Scroll Reveal */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={scrollReveal}
                        className="mt-16"
                    >
                        <GlassCard className="p-12 text-center group">
                            <h2 className="text-3xl font-bold text-slate-800 mb-4">
                                Ready to Build Sovereign Intelligence?
                            </h2>
                            <p className="text-slate-600 text-lg mb-6 max-w-2xl mx-auto">
                                Let's architect an AI ecosystem that respects your data
                                sovereignty while delivering autonomous performance.
                            </p>
                            <GradientButton size="lg">Book a Strategic Review</GradientButton>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
