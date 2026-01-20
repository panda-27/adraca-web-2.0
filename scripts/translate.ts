import { translate } from 'google-translate-api-x';
import * as fs from 'fs';
import * as path from 'path';

// ============================================
// Sovereign Open Source Translation Pipeline
// Using Google Translate (Free, No API Key)
// ============================================

const SOURCE_LANG = 'en';
const TARGET_LANGS = ['de', 'fr', 'es', 'it', 'ja', 'hi', 'ar'];

/**
 * Recursively find missing keys OR English text in target compared to source
 * FORCE RETRANSLATION: If target value matches source English, mark as missing
 */
function getMissingKeys(source: any, target: any): any {
    const missing: any = {};
    let hasMissing = false;

    for (const key in source) {
        if (typeof source[key] === 'object' && !Array.isArray(source[key])) {
            const nestedMissing = getMissingKeys(source[key], target?.[key] || {});
            if (nestedMissing && Object.keys(nestedMissing).length > 0) {
                missing[key] = nestedMissing;
                hasMissing = true;
            }
        } else if (!target || target[key] === undefined || target[key] === source[key]) {
            // ⚠️ CRITICAL: If target value EQUALS source English, force retranslation
            missing[key] = source[key];
            hasMissing = true;
        }
    }

    return hasMissing ? missing : null;
}

/**
 * Recursively merge new translations into existing object
 */
function mergeTranslations(original: any, newTranslations: any): any {
    const merged = { ...original };

    for (const key in newTranslations) {
        if (typeof newTranslations[key] === 'object' && !Array.isArray(newTranslations[key])) {
            merged[key] = mergeTranslations(original[key] || {}, newTranslations[key]);
        } else {
            merged[key] = newTranslations[key];
        }
    }

    return merged;
}

/**
 * Recursively translate all string values in an object
 */
async function translateObject(obj: any, targetLang: string, depth = 0): Promise<any> {
    const translated: any = {};
    const indent = '  '.repeat(depth + 1);

    for (const key in obj) {
        if (typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
            // Recursively translate nested objects
            translated[key] = await translateObject(obj[key], targetLang, depth + 1);
        } else if (typeof obj[key] === 'string') {
            // Translate string values
            try {
                const textToTranslate = obj[key];
                console.log(`${indent}🔄 "${textToTranslate}"`);

                const result = await translate(textToTranslate, {
                    from: SOURCE_LANG,
                    to: targetLang
                });

                translated[key] = result.text;
                console.log(`${indent}✓  "${result.text}"`);

                // Small delay to avoid rate limiting
                await new Promise(resolve => setTimeout(resolve, 100));

            } catch (error: any) {
                console.error(`${indent}❌ Error translating "${key}": ${error.message}`);
                translated[key] = `[TRANSLATION ERROR: ${obj[key]}]`;
            }
        } else {
            // Keep non-string values as-is
            translated[key] = obj[key];
        }
    }

    return translated;
}

/**
 * Main translation pipeline
 */
async function main() {
    console.log('🌍 Sovereign Open Source Translation Pipeline\n');
    console.log('📡 Using Google Translate (Free, No API Key Required)\n');

    const sourcePath = path.join(process.cwd(), 'messages', 'en.json');

    if (!fs.existsSync(sourcePath)) {
        console.error('❌ Source file messages/en.json not found!');
        console.error('💡 Please create messages/en.json with your English content first.');
        process.exit(1);
    }

    const sourceData = JSON.parse(fs.readFileSync(sourcePath, 'utf-8'));
    console.log(`📖 Source: messages/en.json loaded\n`);

    for (const lang of TARGET_LANGS) {
        console.log(`\n${'='.repeat(50)}`);
        console.log(`🔍 Processing ${lang.toUpperCase()}...`);
        console.log('='.repeat(50));

        const targetPath = path.join(process.cwd(), 'messages', `${lang}.json`);
        let targetData: any = {};

        // Load existing translations if file exists
        if (fs.existsSync(targetPath)) {
            targetData = JSON.parse(fs.readFileSync(targetPath, 'utf-8'));
            console.log(`✓ Loaded existing ${lang}.json`);
        } else {
            console.log(`🆕 Creating new ${lang}.json`);
        }

        // Find missing keys
        const missingData = getMissingKeys(sourceData, targetData);

        if (!missingData) {
            console.log(`✨ ${lang.toUpperCase()} is already up to date!`);
            continue;
        }

        console.log(`\n🔍 Found missing translations. Starting translation...\n`);

        try {
            const newTranslations = await translateObject(missingData, lang);
            const finalData = mergeTranslations(targetData, newTranslations);

            // Save to file
            fs.writeFileSync(
                targetPath,
                JSON.stringify(finalData, null, 2),
                'utf-8'
            );

            console.log(`\n✅ ${lang.toUpperCase()} updated successfully!`);

        } catch (error: any) {
            console.error(`\n❌ Failed to translate ${lang.toUpperCase()}: ${error.message}`);
        }
    }

    console.log('\n' + '='.repeat(50));
    console.log('✨ Translation Complete!');
    console.log('🚀 All language files are ready for deployment.');
    console.log('='.repeat(50) + '\n');
}

main().catch(error => {
    console.error('\n❌ Translation pipeline failed:', error.message);
    process.exit(1);
});
