import React, { useState } from 'react';
import { ArrowRight, Quote, User } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import type { ActiveTab } from './Header';

interface AboutPageProps {
  onNavigateTab: (tab: ActiveTab) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigateTab }) => {
  const { lang, isRtl } = useI18n();
  const a = TRANSLATIONS[lang].about;
  const [portraitFailed, setPortraitFailed] = useState(false);

  const problems = [
    { num: a.p1Num, title: a.p1Title, body: a.p1Body },
    { num: a.p2Num, title: a.p2Title, body: a.p2Body },
    { num: a.p3Num, title: a.p3Title, body: a.p3Body },
    { num: a.p4Num, title: a.p4Title, body: a.p4Body },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-14">
      {/* Founder Story & Studio-Framed Portrait Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-5">
          <div className="h-full bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-6">
            <div className="w-60 h-60 sm:w-64 sm:h-64 rounded-full overflow-hidden bg-gradient-to-b from-slate-100 via-teal-50/80 to-slate-200/80 ring-1 ring-slate-200 shadow-sm flex items-center justify-center shrink-0">
              {!portraitFailed ? (
                <img
                  src="/assets/aistudio/250159_Amos_Wani-removebg-preview_b0f26e73.png"
                  alt={a.portraitAlt}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center text-slate-500 gap-2">
                  <User className="w-12 h-12 text-teal-700" />
                </div>
              )}
            </div>
            <div className="space-y-1">
              <p className="text-base font-bold text-slate-900">{a.portraitCaptionName}</p>
              <p className="text-xs text-slate-600">{a.portraitCaptionRole}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-teal-800">{a.kicker}</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
              {a.title}
            </h1>
            <p className="text-base text-slate-700 leading-relaxed">{a.lead}</p>
          </div>

          <div className="pt-5 border-t border-slate-200 space-y-4">
            <h2 className="text-lg font-bold text-slate-900">{a.storyHeading}</h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{a.storyP1}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{a.storyP2}</p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{a.storyP3}</p>
          </div>
        </div>
      </section>

      {/* Founder's Editorial Quote Band */}
      <section aria-label={a.quoteAuthor}>
        <figure className="bg-slate-900 text-white rounded-2xl border border-slate-800 p-8 sm:p-12 space-y-6">
          <Quote className={`w-7 h-7 text-teal-300 ${isRtl ? 'scale-x-[-1]' : ''}`} />
          <blockquote className="text-xl sm:text-2xl font-semibold leading-relaxed text-white max-w-4xl">
            &ldquo;{a.quoteText}&rdquo;
          </blockquote>
          <figcaption className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-2 text-sm">
            <span className="font-semibold text-white">{a.quoteAuthor}</span>
            <span aria-hidden="true" className="text-slate-500">
              ·
            </span>
            <span className="text-teal-300">{a.quoteRole}</span>
          </figcaption>
        </figure>
      </section>

      {/* Four Problems Solved */}
      <section className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{a.problemsHeading}</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{a.problemsDesc}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problems.map((item) => (
            <div
              key={item.num}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-2.5"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-semibold text-teal-700 tabular-nums">
                  {item.num}.
                </span>
                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Action Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1 max-w-xl">
          <h2 className="text-lg font-bold text-slate-900">{a.ctaTitle}</h2>
          <p className="text-sm text-slate-600">{a.ctaDesc}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigateTab('accredited')}
            className="px-5 py-3 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
          >
            <span>{a.ctaOpportunities}</span>
            <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('student')}
            className="px-4 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px]"
          >
            {a.ctaStudent}
          </button>
          <button
            type="button"
            onClick={() => onNavigateTab('organization')}
            className="px-4 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px]"
          >
            {a.ctaPartner}
          </button>
        </div>
      </section>
    </div>
  );
};
