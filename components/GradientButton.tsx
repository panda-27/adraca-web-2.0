import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, ReactNode } from "react";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    size?: "sm" | "md" | "lg";
}

/**
 * GradientButton - Aurora Cool gradient CTA button
 * Features the Deep Azure to Electric Violet gradient with Gloss Sweep effect
 */
export default function GradientButton({
    children,
    className,
    size = "md",
    ...props
}: GradientButtonProps) {
    const sizeClasses = {
        sm: "px-6 py-2 text-sm",
        md: "px-8 py-3 text-base",
        lg: "px-10 py-4 text-lg",
    };

    return (
        <button
            className={cn(
                // Aurora Cool Gradient - using native Tailwind classes
                "bg-gradient-to-r from-azure to-electric",
                "text-white font-semibold",
                "rounded-pill",
                // Shadow with colored glow
                "shadow-lg shadow-indigo-500/20",
                // Hover effects - scale up slightly
                "hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30",
                "transition-all duration-300",
                // Size variants
                sizeClasses[size],
                // Active state
                "active:scale-95",
                // Custom classes
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}
