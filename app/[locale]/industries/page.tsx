"use client";

import { useTranslations } from 'next-intl';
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
    const t = useTranslations('Industries');

    const industries = [
        {
            icon: ShoppingBag,
            title: t('card1_title'),
            description: t('card1_desc'),
        },
        {
            icon: Landmark,
            title: t('card2_title'),
            description: t('card2_desc'),
        },
        {
            icon: Factory,
            title: t('card3_title'),
            description: t('card3_desc'),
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
                            {t('title')}{" "}
                            <span className="bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent">
                                {t('title_highlight')}
                            </span>
                        </motion.h1>
                        <motion.p
                            variants={fadeUpVariant}
                            className="text-xl text-slate-600 max-w-3xl mx-auto"
                        >
                            {t('description')}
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
                                {t('why_title')}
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
                                        {t('domain')}
                                    </div>
                                    <p className="text-slate-600">
                                        {t('domain_desc')}
                                    </p>
                                </motion.div>
                                <motion.div variants={fadeUpVariant}>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-2">
                                        {t('compliance')}
                                    </div>
                                    <p className="text-slate-600">
                                        {t('compliance_desc')}
                                    </p>
                                </motion.div>
                                <motion.div variants={fadeUpVariant}>
                                    <div className="text-4xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent mb-2">
                                        {t('scale')}
                                    </div>
                                    <p className="text-slate-600">
                                        {t('scale_desc')}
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
                                {t('cta_title')}
                            </h2>
                            <p className="text-slate-600 text-lg mb-6 max-w-2xl mx-auto">
                                {t('cta_desc')}
                            </p>
                            <GradientButton size="lg">{t('cta_button')}</GradientButton>
                        </GlassCard>
                    </motion.div>
                </div>
            </main>
        </>
    );
}
