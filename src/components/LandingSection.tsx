import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass, ShieldCheck, Target, Users } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import type { ActiveTab } from './Header';

interface LandingSectionProps {
  isSignedIn: boolean;
  onEnterStudent: () => void;
  onEnterOrganization: () => void;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const LandingSection: React.FC<LandingSectionProps> = ({
  isSignedIn,
  onEnterStudent,
  onEnterOrganization,
  onNavigateTab,
}) => {
  const { lang, isRtl } = useI18n();
  const t = TRANSLATIONS[lang].landing;
  const mv = t.missionVision;
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-16">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs font-medium text-teal-800 mb-3">{t.kicker}</p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight mb-5">
              {t.headline}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl mb-8">
              {t.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateTab('accredited')}
                className="px-5 py-3 text-sm font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                <span>{t.ctaOpportunities}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={onEnterStudent}
                className="px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px]"
              >
                {isSignedIn ? t.ctaGraduateOpen : t.ctaGraduateSignIn}
              </button>
              <button
                type="button"
                onClick={onEnterOrganization}
                className="px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap min-h-[44px]"
              >
                {isSignedIn ? t.ctaPartnerOpen : t.ctaPartnerSignIn}
              </button>
            </div>
            <p className="text-xs text-slate-500">{t.footnote}</p>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            {!heroImgFailed ? (
              <img
                src="/src/assets/images/hero_kakuma_graduates_1795770863813.jpg"
                alt="Form Four graduates collaborating with laptops and notebooks inside a sunlit Kakuma community learning center"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-teal-900 via-slate-800 to-slate-900 flex flex-col justify-end p-8 text-white">
                <Users className="w-8 h-8 text-teal-300 mb-3" />
                <p className="text-lg font-semibold">{t.heroFallbackTitle}</p>
                <p className="text-sm text-slate-300">{t.heroFallbackSub}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Core KPI / Problem Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-6">
          <p className="text-xs text-slate-500 mb-1">{t.kpis.gradesTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{t.kpis.gradesVal}</p>
          <p className="text-xs text-slate-600 mt-2">{t.kpis.gradesDesc}</p>
        </div>
        <div className="bg-white p-6">
          <p className="text-xs text-slate-500 mb-1">{t.kpis.docsTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{t.kpis.docsVal}</p>
          <p className="text-xs text-slate-600 mt-2">{t.kpis.docsDesc}</p>
        </div>
        <div className="bg-white p-6">
          <p className="text-xs text-slate-500 mb-1">{t.kpis.privacyTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{t.kpis.privacyVal}</p>
          <p className="text-xs text-slate-600 mt-2">{t.kpis.privacyDesc}</p>
        </div>
        <div className="bg-white p-6">
          <p className="text-xs text-slate-500 mb-1">{t.kpis.alertsTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{t.kpis.alertsVal}</p>
          <p className="text-xs text-slate-600 mt-2">{t.kpis.alertsDesc}</p>
        </div>
      </section>

      {/* Standout Mission & Vision Editorial Anchor */}
      <section
        aria-label={`${mv.missionLabel} & ${mv.visionLabel}`}
        className="bg-slate-900 text-white rounded-2xl border border-slate-800 overflow-hidden"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Mission Column (7 cols) */}
          <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-teal-300 tracking-wide">
                <Target className="w-4 h-4 shrink-0" />
                <span>{mv.missionLabel}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-snug">
                {mv.missionStatement}
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {mv.missionDetail}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">{mv.commitments.c1Title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{mv.commitments.c1Desc}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">{mv.commitments.c2Title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{mv.commitments.c2Desc}</p>
              </div>
              <div className="space-y-1.5">
                <h3 className="text-sm font-semibold text-white">{mv.commitments.c3Title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{mv.commitments.c3Desc}</p>
              </div>
            </div>
          </div>

          {/* Vision Column (5 cols) */}
          <div className="lg:col-span-5 bg-teal-950/80 border-t lg:border-t-0 lg:border-s border-teal-800/60 p-8 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 tracking-wide">
                <Compass className="w-4 h-4 shrink-0" />
                <span>{mv.visionLabel}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-snug">
                {mv.visionStatement}
              </h2>
              <p className="text-sm text-teal-100/85 leading-relaxed">{mv.visionDetail}</p>
            </div>

            <div className="space-y-4">
              <div className="divide-y divide-teal-800/60 border-t border-b border-teal-800/60">
                <div className="py-3.5 flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums pt-0.5 shrink-0">
                    {mv.horizonItems.h1Num}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {mv.horizonItems.h1Text}
                  </p>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums pt-0.5 shrink-0">
                    {mv.horizonItems.h2Num}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {mv.horizonItems.h2Text}
                  </p>
                </div>
                <div className="py-3.5 flex items-start gap-3">
                  <span className="font-mono text-xs font-semibold text-amber-300 tabular-nums pt-0.5 shrink-0">
                    {mv.horizonItems.h3Num}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    {mv.horizonItems.h3Text}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigateTab('accredited')}
                className="w-full sm:w-auto px-5 py-3 text-sm font-semibold text-slate-900 bg-white rounded-lg hover:bg-teal-50 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap min-h-[44px]"
              >
                <span>{mv.ctaPrimary}</span>
                <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric Three Pillars Bento */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-teal-800 mb-2">{t.pillars.p1Kicker}</p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 mb-3">
              {t.pillars.p1Title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-8 max-w-xl">
              {t.pillars.p1Desc}
            </p>
          </div>
          <button
            type="button"
            onClick={onEnterOrganization}
            className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5 self-start whitespace-nowrap"
          >
            <span>{t.pillars.p1Action}</span>
            <ArrowRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex-1 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-teal-800 mb-2">{t.pillars.p2Kicker}</p>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">{t.pillars.p2Title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{t.pillars.p2Desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('skills')}
              className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5 self-start whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4" />
              <span>{t.pillars.p2Action}</span>
            </button>
          </div>

          <div className="flex-1 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-amber-800 mb-2">{t.pillars.p3Kicker}</p>
              <h2 className="text-lg font-semibold text-slate-900 mb-2">{t.pillars.p3Title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">{t.pillars.p3Desc}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('safety')}
              className="text-sm font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1.5 self-start whitespace-nowrap"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{t.pillars.p3Action}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
