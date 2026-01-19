"use client";

import { usePathname, useRouter } from "@/src/i18n/routing";
import { motion } from "framer-motion";
import { useState, useTransition } from "react";
import { cn } from "@/lib/utils";
import { Globe } from "lucide-react";

const locales = [
    { code: "en", label: "EN", name: "English" },
    { code: "de", label: "DE", name: "Deutsch" },
    { code: "fr", label: "FR", name: "Français" },
] as const;

/**
 * LanguageSwitcher - Liquid Glass language toggle
 * Features:
 * - Glassmorphic pill design with backdrop blur
 * - Smooth sliding indicator with framer-motion
 * - Preserves user's current page when switching locales
 */
export default function LanguageSwitcher() {
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    // Extract current locale from pathname
    const currentLocale = pathname.split("/")[1] || "en";
    const currentIndex = locales.findIndex((l) => l.code === currentLocale);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    const handleLocaleChange = (locale: string) => {
        startTransition(() => {
            // Use next-intl's router to switch locale while preserving pathname
            router.replace(pathname, { locale });
        });
    };

    return (
        <div
            className={cn(
                // Glassmorphic container
                "relative flex items-center gap-1",
                "bg-white/50 backdrop-blur-md",
                "border border-white/60",
                "rounded-full",
                "p-1",
                // Shadow and effects
                "shadow-glass-rest",
                "transition-all duration-300",
                isPending && "opacity-60 pointer-events-none"
            )}
        >
            {/* Sliding background indicator */}
            <motion.div
                className="absolute inset-y-1 bg-gradient-to-r from-azure/20 to-electric/20 backdrop-blur-sm rounded-full border border-azure/30"
                initial={false}
                animate={{
                    left: `${currentIndex * 33.333}%`,
                    width: "33.333%",
                }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 30,
                }}
            />

            {/* Language buttons */}
            {locales.map((locale, index) => {
                const isActive = locale.code === currentLocale;
                const isHovered = hoveredIndex === index;

                return (
                    <button
                        key={locale.code}
                        onClick={() => handleLocaleChange(locale.code)}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className={cn(
                            "relative z-10 px-3 py-1.5 rounded-full",
                            "text-sm font-medium",
                            "transition-all duration-200",
                            "min-w-[44px]", // Touch target
                            isActive
                                ? "text-azure font-bold"
                                : "text-slate-600 hover:text-azure"
                        )}
                        aria-label={`Switch to ${locale.name}`}
                        title={locale.name}
                    >
                        {/* Globe icon for active language */}
                        {isActive && (
                            <motion.div
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="inline-block mr-1"
                            >
                                <Globe className="w-3 h-3 inline" />
                            </motion.div>
                        )}
                        {locale.label}
                    </button>
                );
            })}
        </div>
    );
}
