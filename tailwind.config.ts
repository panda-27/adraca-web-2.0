import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                // Base Layer
                background: "#F9FAFB", // Very slight gray to pop the white glass
                surface: "#FFFFFF",    // Used with opacity for glass

                // Typography
                primary: "#111827",    // High contrast headings
                secondary: "#6B7280",  // Body text

                // Accent Gradient (Aurora Cool)
                azure: "#0055FF",      // Start
                electric: "#8F00FF",   // End
            },
            borderRadius: {
                'glass': '1.5rem',     // rounded-3xl (24px) for cards
                'pill': '9999px',      // rounded-full for buttons
            },
            boxShadow: {
                // Resting State: Subtle colored glow
                'glass-rest': '0 20px 25px -5px rgb(99 102 241 / 0.1), 0 8px 10px -6px rgb(99 102 241 / 0.1)',
                // Hover State: Deepens depth
                'glass-hover': '0 25px 50px -12px rgb(99 102 241 / 0.25)',
            },
            backgroundImage: {
                'aurora-gradient': 'linear-gradient(to right, #0055FF, #8F00FF)',
            },
        },
    },
    plugins: [require('@tailwindcss/typography')],
};
export default config;
