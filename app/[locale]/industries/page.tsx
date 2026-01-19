"use client";

import { GlassCard, GradientButton, Navbar } from "@/components";
import { motion } from "framer-motion";
import { ShoppingBag, Landmark, Factory } from "lucide-react";

// Premium bezier curve
const premiumEase = [0.25, 0.1, 0.25, 1.0];

// Stagger configuration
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

const scrollReveal = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: premiumEase },
    },
};

export default function IndustriesPage() {
    const industries = [
        {
            icon: ShoppingBag,
            title: "Consumer Goods (CGS)",
            description: "The Agentic Retailer & Hyper-Personalization at Scale.",
        },
        {
            icon: Landmark,
            title: "Financial Services",
            description:
                "Sovereign FinCrime Detection & Algorithmic Risk Assessment.",
        },
        {
            icon: Factory,
            title: "Manufacturing",
            description: "Predictive Maintenance 2.0.",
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
                            Industries We{" "}
                            <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                                Transform
                            </span>
                        </motion.h1>
                        <motion.p
                            variants={fadeUpVariant}
                            className="text-xl text-slate-600 max-w-3xl mx-auto"
                        >
                            Deploying sovereign intelligence and agentic AI across the world's
                            most demanding sectors.
                        </motion.p>
                    </motion.div>

                    {/* Industries Grid with Cascading Animation */}
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        className="grid md:grid-cols-3 gap-6 mb-16"
                    >
                        {industries.map((industry) => {
                            const Icon = industry.icon;
                            return (
                                <motion.div key={industry.title} variants={fadeUpVariant}>
                                    <GlassCard className="p-8 h-full group">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                            <Icon className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-800 mb-3">
                                            {industry.title}
                                        </h3>
                                        <p className="text-slate-600">{industry.description}</p>
                                    </GlassCard>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* Deep Dive Section with Scroll Reveal */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={scrollReveal}
                        className="mb-16"
                    >
                        <GlassCard className="p-12 group">
                            <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">
                                Why Industry-Specific Matters
                            </h2>
                            <motion.div
                                variants={staggerContainer}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                className="grid md:grid-cols-3 gap-8 text-center"
                            >
                                <motion.div variants={fadeUpVariant}>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-2">
                                        Domain
                                    </div>
                                    <p className="text-slate-600">
                                        Deep expertise in regulatory frameworks and operational
                                        constraints
                                    </p>
                                </motion.div>
                                <motion.div variants={fadeUpVariant}>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-2">
                                        Compliance
                                    </div>
                                    <p className="text-slate-600">
                                        Built-in governance for sector-specific regulations
                                    </p>
                                </motion.div>
                                <motion.div variants={fadeUpVariant}>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-2">
                                        Scale
                                    </div>
                                    <p className="text-slate-600">
                                        Proven architectures for enterprise-grade deployment
                                    </p>
                                </motion.div>
                            </motion.div>
                        </GlassCard>
                    </motion.div>

                    {/* CTA with Scroll Reveal */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={scrollReveal}
                        className="text-center"
                    >
                        <GlassCard className="p-12">
                            <h2 className="text-3xl font-bold text-slate-800 mb-4">
                                Your Industry. Our Expertise.
                            </h2>
                            <p className="text-slate-600 text-lg mb-6 max-w-2xl mx-auto">
                                Every sector has unique challenges. Let's discuss how sovereign
                                intelligence can transform yours.
                            </p>
                            <GradientButton size="lg">Explore Industry Solutions</GradientButton>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
