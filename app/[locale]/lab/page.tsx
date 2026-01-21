"use client";

import { useTranslations } from 'next-intl';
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
    const t = useTranslations('Lab');

    const innovations = [
        {
            icon: Brain,
            title: t('card1_title'),
            description: t('card1_desc'),
        },
        {
            icon: Cpu,
            title: t('card2_title'),
            description: t('card2_desc'),
        },
        {
            icon: Sparkles,
            title: t('card3_title'),
            description: t('card3_desc'),
        },
        {
            icon: TestTube,
            title: t('card4_title'),
            description: t('card4_desc'),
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
                            {t('title')}{" "}
                            <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                                {t('title_highlight')}
                            </span>
                        </h1>
                        <p className="text-xl text-secondary max-w-3xl mx-auto mb-8">
                            {t('description')}
                        </p>
                        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-azure/10 to-electric/10 rounded-full border border-azure/20">
                            <FlaskConical className="w-5 h-5 text-azure" />
                            <span className="text-primary font-medium">
                                {t('active_experiments')}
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
                                        {t('featured')}
                                    </div>
                                    <h2 className="text-3xl font-bold text-primary mb-4">
                                        {t('featured_title')}
                                    </h2>
                                    <p className="text-secondary text-lg mb-6">
                                        {t('featured_desc')}
                                    </p>
                                    <div className="flex gap-4 justify-center md:justify-start">
                                        <GradientButton>{t('explore_project')}</GradientButton>
                                        <GradientButton className="!bg-white/60 !text-primary hover:!bg-white/80">
                                            {t('view_demo')}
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
                                {t('collaborate_title')}
                            </h2>
                            <p className="text-secondary text-lg mb-6 max-w-2xl mx-auto">
                                {t('collaborate_desc')}
                            </p>
                            <GradientButton size="lg">{t('get_involved')}</GradientButton>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
