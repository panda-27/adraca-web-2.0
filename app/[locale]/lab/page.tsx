"use client";

import { GlassCard, GradientButton, Navbar } from "@/components";
import { motion } from "framer-motion";
import {
    FlaskConical,
    Sparkles,
    Rocket,
    Cpu,
    Brain,
    TestTube,
} from "lucide-react";

export default function LabPage() {
    const innovations = [
        {
            icon: Brain,
            title: "AI & Machine Learning",
            description:
                "Experimenting with cutting-edge AI models and machine learning algorithms to solve complex problems.",
        },
        {
            icon: Cpu,
            title: "Edge Computing",
            description:
                "Developing distributed systems that bring computation closer to data sources for faster processing.",
        },
        {
            icon: Sparkles,
            title: "Interactive Experiences",
            description:
                "Creating immersive user experiences with advanced animations and real-time interactions.",
        },
        {
            icon: TestTube,
            title: "Emerging Technologies",
            description:
                "Researching and prototyping with the latest technologies before they hit mainstream.",
        },
    ];

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-background pt-32 px-4 pb-16">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="text-center mb-16"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
                            The{" "}
                            <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                                Lab
                            </span>
                        </h1>
                        <p className="text-xl text-secondary max-w-3xl mx-auto mb-8">
                            Our innovation laboratory where we experiment with emerging
                            technologies and push the boundaries of what's possible.
                        </p>
                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-azure/10 to-electric/10 rounded-full border border-azure/20">
                            <FlaskConical className="w-5 h-5 text-azure" />
                            <span className="text-primary font-medium">
                                Currently: 12 Active Experiments
                            </span>
                        </div>
                    </motion.div>

                    {/* Innovations Grid */}
                    <div className="grid md:grid-cols-2 gap-6 mb-16">
                        {innovations.map((innovation, index) => {
                            const Icon = innovation.icon;
                            return (
                                <motion.div
                                    key={innovation.title}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.8,
                                        ease: [0.16, 1, 0.3, 1],
                                        delay: 0.1 * index,
                                    }}
                                >
                                    <GlassCard className="p-8 h-full hover:scale-105 transition-transform duration-300">
                                        <div className="w-14 h-14 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4">
                                            <Icon className="w-7 h-7 text-white" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-primary mb-3">
                                            {innovation.title}
                                        </h3>
                                        <p className="text-secondary">{innovation.description}</p>
                                    </GlassCard>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* Feature Project */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                        className="mb-16"
                    >
                        <GlassCard className="p-12">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-shrink-0">
                                    <div className="w-24 h-24 rounded-glass bg-gradient-to-r from-azure to-electric flex items-center justify-center">
                                        <Rocket className="w-12 h-12 text-white" />
                                    </div>
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <div className="inline-block px-4 py-1 bg-electric/10 rounded-full text-electric text-sm font-semibold mb-4">
                                        Featured Project
                                    </div>
                                    <h2 className="text-3xl font-bold text-primary mb-4">
                                        Next-Gen Design System
                                    </h2>
                                    <p className="text-secondary text-lg mb-6">
                                        We're building the future of web design with our glassmorphic
                                        component library. Ultra-clean aesthetics meet fluid
                                        animations powered by Framer Motion.
                                    </p>
                                    <div className="flex gap-4 justify-center md:justify-start">
                                        <GradientButton>Explore Project</GradientButton>
                                        <GradientButton className="!bg-white/60 !text-primary hover:!bg-white/80">
                                            View Demo
                                        </GradientButton>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Join CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
                    >
                        <GlassCard className="p-12 text-center">
                            <h2 className="text-3xl font-bold text-primary mb-4">
                                Interested in Collaborating?
                            </h2>
                            <p className="text-secondary text-lg mb-6 max-w-2xl mx-auto">
                                We're always looking for innovative minds to join our research
                                initiatives and experimental projects.
                            </p>
                            <GradientButton size="lg">Get Involved</GradientButton>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
