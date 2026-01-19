"use client";

import { GlassCard, GradientButton, Navbar } from "@/components";
import { motion } from "framer-motion";
import {
    Users,
    Target,
    Award,
    Globe,
    Heart,
    Lightbulb,
} from "lucide-react";

export default function FirmPage() {
    const values = [
        {
            icon: Lightbulb,
            title: "Innovation First",
            description:
                "We constantly push boundaries and embrace new technologies to deliver cutting-edge solutions.",
        },
        {
            icon: Heart,
            title: "Client-Centric",
            description:
                "Your success is our success. We build lasting partnerships based on trust and results.",
        },
        {
            icon: Award,
            title: "Excellence",
            description:
                "We maintain the highest standards in everything we do, from code quality to customer service.",
        },
        {
            icon: Globe,
            title: "Global Reach",
            description:
                "Working with clients worldwide, bringing international expertise to every project.",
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
                            About{" "}
                            <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                                The Firm
                            </span>
                        </h1>
                        <p className="text-xl text-secondary max-w-3xl mx-auto">
                            A technology consultancy dedicated to transforming businesses
                            through innovative software solutions and strategic digital
                            transformation.
                        </p>
                    </motion.div>

                    {/* Mission Statement */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                        className="mb-16"
                    >
                        <GlassCard className="p-12">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-shrink-0">
                                    <div className="w-20 h-20 rounded-glass bg-gradient-to-r from-azure to-electric flex items-center justify-center">
                                        <Target className="w-10 h-10 text-white" />
                                    </div>
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <h2 className="text-3xl font-bold text-primary mb-4">
                                        Our Mission
                                    </h2>
                                    <p className="text-secondary text-lg">
                                        To empower businesses with transformative technology
                                        solutions that drive growth, efficiency, and innovation. We
                                        believe in creating beautiful, functional software that makes
                                        a real difference in how organizations operate and serve their
                                        customers.
                                    </p>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* Core Values */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                        className="mb-16"
                    >
                        <h2 className="text-3xl font-bold text-primary text-center mb-12">
                            Our Core Values
                        </h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {values.map((value, index) => {
                                const Icon = value.icon;
                                return (
                                    <motion.div
                                        key={value.title}
                                        initial={{ opacity: 0, y: 40 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            duration: 0.8,
                                            ease: [0.16, 1, 0.3, 1],
                                            delay: 0.3 + 0.1 * index,
                                        }}
                                    >
                                        <GlassCard className="p-6 h-full hover:scale-105 transition-transform duration-300 text-center">
                                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-azure to-electric flex items-center justify-center mb-4 mx-auto">
                                                <Icon className="w-6 h-6 text-white" />
                                            </div>
                                            <h3 className="text-xl font-bold text-primary mb-2">
                                                {value.title}
                                            </h3>
                                            <p className="text-secondary text-sm">
                                                {value.description}
                                            </p>
                                        </GlassCard>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>

                    {/* Team Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.7 }}
                        className="mb-16"
                    >
                        <GlassCard className="p-12">
                            <div className="flex flex-col md:flex-row items-center gap-8">
                                <div className="flex-shrink-0">
                                    <div className="w-20 h-20 rounded-glass bg-gradient-to-r from-azure to-electric flex items-center justify-center">
                                        <Users className="w-10 h-10 text-white" />
                                    </div>
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <h2 className="text-3xl font-bold text-primary mb-4">
                                        Our Team
                                    </h2>
                                    <p className="text-secondary text-lg mb-6">
                                        We're a diverse team of designers, developers, and strategists
                                        passionate about creating exceptional digital experiences. With
                                        expertise spanning multiple industries and technologies, we
                                        bring a wealth of knowledge to every project.
                                    </p>
                                    <div className="grid grid-cols-3 gap-6 text-center">
                                        <div>
                                            <div className="text-3xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-1">
                                                25+
                                            </div>
                                            <p className="text-secondary text-sm">Team Members</p>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-1">
                                                10+
                                            </div>
                                            <p className="text-secondary text-sm">Years Experience</p>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-1">
                                                15+
                                            </div>
                                            <p className="text-secondary text-sm">Countries</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </GlassCard>
                    </motion.div>

                    {/* CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.8 }}
                    >
                        <GlassCard className="p-12 text-center">
                            <h2 className="text-3xl font-bold text-primary mb-4">
                                Let's Work Together
                            </h2>
                            <p className="text-secondary text-lg mb-6 max-w-2xl mx-auto">
                                Ready to start your next project? We'd love to hear from you and
                                discuss how we can help bring your vision to life.
                            </p>
                            <div className="flex gap-4 justify-center flex-wrap">
                                <GradientButton size="lg">Schedule a Call</GradientButton>
                                <GradientButton
                                    size="lg"
                                    className="!bg-white/60 !text-primary hover:!bg-white/80"
                                >
                                    View Portfolio
                                </GradientButton>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
