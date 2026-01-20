"use client";

import { useTranslations } from 'next-intl';
import { Link } from '@/src/i18n/routing';
import { ArrowRight, Cpu, ShieldCheck, Zap } from "lucide-react";
import { Navbar } from "@/components";

export default function HomePage() {
  const t = useTranslations('Hero');
  const tDiff = useTranslations('Difference');

  return (
    <>
      <Navbar />

      <div className="flex flex-col items-center justify-center min-h-screen bg-white text-center px-4 pt-10 pb-20">

        {/* HERO SECTION */}
        <div className="max-w-5xl mx-auto mt-16 md:mt-24">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 tracking-tight mb-8 leading-tight">
            {t('title')} <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              {t('subtitle')}
            </span>
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            {t('description')}
          </p>

          <Link
            href="/solutions"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 text-white font-semibold py-4 px-8 rounded-full shadow-lg transition-all"
          >
            {t('cta_primary')}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* ADRACA DIFFERENCE SECTION */}
        <div className="mt-32 w-full max-w-6xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-16">{tDiff('title')}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {/* Card 1 */}
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-6 text-white">
                <Cpu size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">{tDiff('card1_title')}</h3>
              <p className="text-gray-600 leading-relaxed">{tDiff('card1_desc')}</p>
            </div>

            {/* Card 2 */}
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-6 text-white">
                <ShieldCheck size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">{tDiff('card2_title')}</h3>
              <p className="text-gray-600 leading-relaxed">{tDiff('card2_desc')}</p>
            </div>

            {/* Card 3 */}
            <div className="p-8 bg-white border border-gray-100 rounded-3xl shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mb-6 text-white">
                <Zap size={24} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">{tDiff('card3_title')}</h3>
              <p className="text-gray-600 leading-relaxed">{tDiff('card3_desc')}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
