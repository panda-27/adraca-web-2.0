import "../globals.css";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/src/i18n/routing';
import { setRequestLocale } from 'next-intl/server';
import { ChatInterface } from '@/components/chat/chat-interface';

export default async function LocaleLayout({
    children,
    params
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

    // Enable static rendering
    setRequestLocale(locale);

    // Fetch messages for the current locale
    const messages = await getMessages();

    return (
        <html lang={locale}>
            <body className="antialiased min-h-screen bg-slate-50">
                <NextIntlClientProvider locale={locale} messages={messages}>
                    {children}
                    <ChatInterface />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
