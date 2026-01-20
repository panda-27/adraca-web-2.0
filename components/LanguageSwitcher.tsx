'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/src/i18n/routing';
import { motion } from 'framer-motion';
import { useTransition } from 'react';
import clsx from 'clsx';

const LANGUAGES = [
    { code: 'en', label: 'EN' },
    { code: 'de', label: 'DE' },
    { code: 'fr', label: 'FR' },
    { code: 'es', label: 'ES' },
    { code: 'it', label: 'IT' },
    { code: 'ja', label: 'JA' },
    { code: 'hi', label: 'HI' },
    { code: 'ar', label: 'AR' },
];

/**
 * LanguageSwitcher - Mission 8 "Liquid Glass" Language Toggle
 * 
 * Design Specs:
 * - Container: bg-white/10, backdrop-blur-md, border-white/20
 * - Active State: bg-blue-600/80 sliding pill with layoutId
 * - Animation: Spring physics (stiffness: 350, damping: 30)
 * - Functionality: Preserves current page path on locale switch
 */
export default function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname(); // Returns path WITHOUT locale prefix
    const [isPending, startTransition] = useTransition();

    const handleSwitch = (newLocale: string) => {
        startTransition(() => {
            // Use push with locale option - pathname is already locale-free
            router.push(pathname, { locale: newLocale });
        });
    };

    return (
        <div className="relative flex p-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-inner">
            {LANGUAGES.map((lang) => {
                const isActive = locale === lang.code;
                return (
                    <button
                        key={lang.code}
                        onClick={() => handleSwitch(lang.code)}
                        disabled={isPending}
                        className={clsx(
                            "relative z-10 px-3 py-1.5 text-sm font-medium transition-colors duration-200",
                            isActive ? "text-white" : "text-slate-300 hover:text-white",
                            isPending && "opacity-50 cursor-not-allowed"
                        )}
                        aria-label={`Switch to ${lang.code.toUpperCase()}`}
                    >
                        {lang.label}
                        {isActive && (
                            <motion.div
                                layoutId="active-lang-pill"
                                className="absolute inset-0 z-[-1] bg-blue-600/80 rounded-full shadow-lg"
                                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                            />
                        )}
                    </button>
                );
            })}
        </div>
    );
}
