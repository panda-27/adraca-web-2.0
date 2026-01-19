"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
    children: ReactNode;
    className?: string;
}

/**
 * GlassCard - Core glassmorphic card component with 3D hover effect
 * Implements the "Adraca Glass" recipe with premium animations
 */
export default function GlassCard({ children, className }: GlassCardProps) {
    return (
        <motion.div
            whileHover={{
                y: -5,
                transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] },
            }}
            className={cn(
                // Adraca Glass Recipe
                "bg-white/60 backdrop-blur-xl",
                "border border-white/40",
                "rounded-glass",
                // Elevation with colored shadows - deepens on hover
                "shadow-glass-rest hover:shadow-2xl hover:shadow-indigo-500/20",
                "transition-all duration-300",
                // Custom classes
                className
            )}
        >
            {children}
        </motion.div>
    );
}
