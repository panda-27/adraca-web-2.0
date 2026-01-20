import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({ requestLocale }) => {
    // This typically corresponds to the `[locale]` segment
    let locale = await requestLocale;

    // Ensure that a valid locale is used
    if (!locale || !routing.locales.includes(locale as any)) {
        locale = routing.defaultLocale;
    }

    // Load the dictionary for the active locale
    // NOTE: This assumes your folder structure is:
    // root/
    //   src/
    //     i18n/
    //       request.ts
    //   messages/
    //     en.json
    //     fr.json
    try {
        return {
            locale,
            messages: (await import(`../../messages/${locale}.json`)).default
        };
    } catch (error) {
        console.error(`❌ Error loading messages for locale "${locale}":`, error);
        // Fallback to English if the specific language file crashes
        return {
            locale,
            messages: (await import(`../../messages/en.json`)).default
        };
    }
});
