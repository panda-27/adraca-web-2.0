"use client";

import { cn } from "@/lib/utils";
import { useParams } from "next/navigation";
import Link from "next/link";
import GradientButton from "./GradientButton";
import LanguageSwitcher from "./LanguageSwitcher";
import { Menu, X } from "lucide-react";
import { useState } from "react";

/**
 * Navbar - Floating, pill-shaped navigation bar
 * Features glassmorphic design with Aurora Cool gradient CTA
 */
export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const params = useParams();

    // Get current locale from URL params
    const currentLocale = (params.locale as string) || "en";

    const navLinks = [
        { href: `/${currentLocale}`, label: "Home" },
        { href: `/${currentLocale}/solutions`, label: "Solutions" },
        { href: `/${currentLocale}/industries`, label: "Industries" },
        { href: `/${currentLocale}/lab`, label: "The" },
        { href: `/${currentLocale}/firm`, label: "The Firm" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 px-4 mt-6">
            <div
                className={cn(
                    // Glassmorphic pill container
                    "bg-white/70 backdrop-blur-xl",
                    "border border-white/40",
                    "rounded-full",
                    "mx-auto max-w-6xl",
                    "px-8 py-4",
                    // Shadow
                    "shadow-glass-rest",
                    "transition-all duration-300"
                )}
            >
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link
                        href={`/${currentLocale}`}
                        className="text-2xl font-bold bg-gradient-to-r from-azure to-electric bg-clip-text text-transparent"
                    >
                        Adraca
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "text-primary font-medium",
                                    "hover:text-azure transition-colors duration-200",
                                    "relative group"
                                )}
                            >
                                {link.label}
                                {/* Underline effect */}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-azure to-electric group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}

                        {/* Language Switcher */}
                        <LanguageSwitcher />

                        {/* CTA Button */}
                        <GradientButton size="sm">Book Review</GradientButton>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-primary hover:text-azure transition-colors"
                        aria-label="Toggle menu"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isOpen && (
                    <div className="md:hidden mt-6 pt-6 border-t border-white/40">
                        <div className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setIsOpen(false)}
                                    className="text-primary font-medium hover:text-azure transition-colors duration-200 py-2"
                                >
                                    {link.label}
                                </Link>
                            ))}

                            {/* Language Switcher - Mobile */}
                            <div className="flex justify-center my-2">
                                <LanguageSwitcher />
                            </div>

                            <GradientButton size="sm" className="w-full mt-2">
                                Book Review
                            </GradientButton>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
