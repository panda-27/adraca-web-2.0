"use client";

import { useTranslations } from 'next-intl';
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
    const t = useTranslations('Firm');

    const values = [
        {
            icon: Lightbulb,
            title: t('value1_title'),
            description: t('value1_desc'),
        },
        {
            icon: Heart,
            title: t('value2_title'),
            description: t('value2_desc'),
        },
        {
            icon: Award,
            title: t('value3_title'),
            description: t('value3_desc'),
        },
        {
            icon: Globe,
            title: t('value4_title'),
            description: t('value4_desc'),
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
                        <p className="text-xl text-secondary max-w-3xl mx-auto">
                            {t('description')}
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
                                        {t('mission_title')}
                                    </h2>
                                    <p className="text-secondary text-lg">
                                        {t('mission_desc')}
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
                            {t('values_title')}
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
                                        {t('team_title')}
                                    </h2>
                                    <p className="text-secondary text-lg mb-6">
                                        {t('team_desc')}
                                    </p>
                                    <div className="grid grid-cols-3 gap-6 text-center">
                                        <div>
                                            <div className="text-3xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-1">
                                                25+
                                            </div>
                                            <p className="text-secondary text-sm">{t('team_members')}</p>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-1">
                                                10+
                                            </div>
                                            <p className="text-secondary text-sm">{t('years_experience')}</p>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-1">
                                                15+
                                            </div>
                                            <p className="text-secondary text-sm">{t('countries')}</p>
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
                                {t('cta_title')}
                            </h2>
                            <p className="text-secondary text-lg mb-6 max-w-2xl mx-auto">
                                {t('cta_desc')}
                            </p>
                            <div className="flex gap-4 justify-center flex-wrap">
                                <GradientButton size="lg">{t('schedule_call')}</GradientButton>
                                <GradientButton
                                    size="lg"
                                    className="!bg-white/60 !text-primary hover:!bg-white/80"
                                >
                                    {t('view_portfolio')}
                                </GradientButton>
                            </div>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
