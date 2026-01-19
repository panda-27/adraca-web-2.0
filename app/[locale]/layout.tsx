import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Script from "next/script";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/src/i18n/routing';

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

// Engineering Authority Metadata Configuration
export const metadata: Metadata = {
    title: {
        template: "%s | Adraca - Sovereign AI Engineering",
        default: "Adraca | Enterprise Agentic AI & Sovereign Data Engineering",
    },
    description:
        "Specialized engineering firm for Agentic Systems, Sovereign Data Fabrics, and AI Governance. Architecting the post-generative future.",
    keywords: [
        "Agentic AI",
        "Sovereign Data",
        "Enterprise AI",
        "AI Governance",
        "Data Fabric",
        "MLOps",
        "EU AI Act Compliance",
        "Cross-Border Data",
    ],
    openGraph: {
        type: "website",
        locale: "en_US",
        siteName: "Adraca Engineering",
        images: [
            {
                url: "/og-blueprint.png",
                width: 1200,
                height: 630,
                alt: "Adraca System Architecture",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Adraca | Enterprise Agentic AI Engineering",
        description:
            "Sovereign intelligence solutions for the post-generative enterprise.",
        images: ["/og-blueprint.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

// JSON-LD Structured Data for Professional Service
const adracaSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Adraca",
    legalName: "Adraca Engineering Ltd.",
    url: "https://www.adraca.com",
    knowsAbout: ["Agentic Systems", "Sovereign Data", "AI Governance"],
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Enterprise AI Engineering Services",
        itemListElement: [
            { "@type": "Offer", name: "Sovereign Data Fabric Architecture" },
            { "@type": "Offer", name: "Agentic Workflow Orchestration" },
            { "@type": "Offer", name: "EU AI Act Compliance Frameworks" },
            { "@type": "Offer", name: "Enterprise AI Engineering & MLOps" },
        ],
    },
};

export default async function LocaleLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}) {
    // Await the params to get the locale
    const { locale } = await params;

    // Ensure that the incoming `locale` is valid
    if (!routing.locales.includes(locale as any)) {
        notFound();
    }

    // Fetch messages for the current locale
    const messages = await getMessages();

    return (
        <html lang={locale}>
            <head>
                {/* JSON-LD Structured Data */}
                <Script
                    id="schema-org"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(adracaSchema) }}
                />
            </head>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <NextIntlClientProvider messages={messages}>
                    {children}
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
