import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ExternalLink, Info, ShieldCheck } from 'lucide-react';
import type { AccreditedOpportunity } from '../data/accreditedOpportunities';
import { useI18n } from '../i18n/I18nContext';
import { getLocalizedAccreditedOpportunities } from '../i18n/localizedContent';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CAREER_TRACKS,
  KCSE_GRADES,
  gradeToPoints,
  type CareerTrack,
  type KcseGrade,
  type StudentProfile,
} from '../types/domain';
import { evaluateAccreditedOpportunity } from '../utils/matching';
import type { ActiveTab } from './Header';

interface AccreditedOpportunitiesProps {
  profile: StudentProfile | null;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const AccreditedOpportunities: React.FC<AccreditedOpportunitiesProps> = ({
  profile,
  onNavigateTab,
}) => {
  const { lang } = useI18n();
  const t = TRANSLATIONS[lang];
  const s = t.accredited;
  const localizedOpps = useMemo(() => getLocalizedAccreditedOpportunities(lang), [lang]);

  const [kcseGrade, setKcseGrade] = useState<KcseGrade>(profile?.kcseGrade || 'C-');
  const [careerTrack, setCareerTrack] = useState<CareerTrack>(
    profile?.careerTrack || 'Software & Digital Work'
  );
  const [hasRefugeeId, setHasRefugeeId] = useState<boolean>(profile?.hasRefugeeId ?? true);
  const [hasTravelDoc, setHasTravelDoc] = useState<boolean>(profile?.hasTravelDoc ?? false);
  const [filterCategory, setFilterCategory] = useState<
    'All' | 'Eligible' | AccreditedOpportunity['category']
  >('All');
  const [expandedId, setExpandedId] = useState<string | null>(localizedOpps[0].id);

  useEffect(() => {
    if (profile) {
      setKcseGrade(profile.kcseGrade);
      setCareerTrack(profile.careerTrack);
      setHasRefugeeId(profile.hasRefugeeId);
      setHasTravelDoc(profile.hasTravelDoc);
    }
  }, [profile]);

  const completedModulesCount = profile?.completedModules.length ?? 0;

  const evaluatedList = useMemo(() => {
    const candidate = {
      kcseGrade,
      kcsePoints: gradeToPoints(kcseGrade),
      careerTrack,
      hasRefugeeId,
      hasTravelDoc,
      completedModulesCount,
    };

    return localizedOpps
      .map((opp) => ({
        opp,
        match: evaluateAccreditedOpportunity(candidate, opp, lang),
      }))
      .sort(
        (a, b) => Number(b.match.eligible) - Number(a.match.eligible) || b.match.score - a.match.score
      );
  }, [kcseGrade, careerTrack, hasRefugeeId, hasTravelDoc, completedModulesCount, localizedOpps, lang]);

  const eligibleCount = evaluatedList.filter((item) => item.match.eligible).length;

  const visibleList = evaluatedList.filter((item) => {
    if (filterCategory === 'All') return true;
    if (filterCategory === 'Eligible') return item.match.eligible;
    return item.opp.category === filterCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* Header & Instant Eligibility Checker */}
      <section className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-teal-800 mb-2">{s.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-2">{s.title}</h1>
            <p className="text-sm text-slate-600 leading-relaxed">{s.subtitle}</p>
          </div>
          <div className="text-start lg:text-end shrink-0">
            <p className="text-xs text-slate-500">{s.matchesFound}</p>
            <p className="text-3xl font-bold text-teal-800 tabular-nums" dir="ltr">
              {eligibleCount} / {localizedOpps.length}
            </p>
          </div>
        </div>

        {/* Live Checker Controls */}
        <div className="pt-5 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">{s.gradeLabel}</label>
            <select
              value={kcseGrade}
              onChange={(e) => setKcseGrade(e.target.value as KcseGrade)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            >
              {KCSE_GRADES.map((g) => (
                <option key={g.grade} value={g.grade}>
                  {g.grade} ({g.points}) — {t.domains.kcseBands[g.bandLabel] || g.bandLabel}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              {s.careerLabel}
            </label>
            <select
              value={careerTrack}
              onChange={(e) => setCareerTrack(e.target.value as CareerTrack)}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            >
              {CAREER_TRACKS.map((trk) => (
                <option key={trk} value={trk}>
                  {t.domains.tracks[trk] || trk}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2 pb-1">
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={hasRefugeeId}
                onChange={(e) => setHasRefugeeId(e.target.checked)}
                className="accent-teal-700"
              />
              <span>{s.haveRefugeeId}</span>
            </label>
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={hasTravelDoc}
                onChange={(e) => setHasTravelDoc(e.target.checked)}
                className="accent-teal-700"
              />
              <span>{s.haveTravelDoc}</span>
            </label>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-2.5 flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] text-slate-500">{s.modulesDone}</p>
              <p className="text-sm font-mono font-semibold text-slate-900 tabular-nums" dir="ltr">
                {completedModulesCount} / 4
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('skills')}
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
            >
              {s.boostReadiness}
            </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit">
        {(
          [
            'All',
            'Eligible',
            'Scholarship Track',
            'University Degree',
            'TVET & Vocational',
            'Digital Apprenticeship',
            'Bridging Course',
          ] as const
        ).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
              filterCategory === cat
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat === 'All'
              ? `${s.filterAll} (${evaluatedList.length})`
              : cat === 'Eligible'
              ? `${s.filterEligible} (${eligibleCount})`
              : t.domains.categories[cat] || cat}
          </button>
        ))}
      </div>

      {/* Accredited Opportunities Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {visibleList.map(({ opp, match }) => {
          const isExpanded = expandedId === opp.id;
          const catLabel = t.domains.categories[opp.category] || opp.category;

          return (
            <article
              key={opp.id}
              className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3 text-xs">
                  <span className="text-slate-500">
                    {catLabel} · {opp.accreditation}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 ${
                      match.eligible ? 'text-teal-700' : 'text-amber-700'
                    }`}
                  >
                    {match.eligible ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Info className="w-4 h-4" />
                    )}
                    <span>{match.eligible ? s.eligibleTag : s.reviewTag}</span>
                  </span>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">{opp.title}</h2>
                  <p className="text-xs font-medium text-teal-800 mt-0.5">{opp.provider}</p>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">{opp.coverage}</p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 font-mono tabular-nums pt-1">
                  <span>
                    {s.baseKcse} {opp.minKcseGrade}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {s.ageLabel} {opp.ageRule}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{opp.campAccess}</span>
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs">
                  {match.matchedReasons.map((reason) => (
                    <p key={reason} className="text-teal-800">
                      ✓ {reason}
                    </p>
                  ))}
                  {match.blockers.map((blocker) => (
                    <p key={blocker} className="text-amber-800">
                      • {blocker}
                    </p>
                  ))}
                  {match.bridgingTip && (
                    <p className="text-slate-600 italic pt-1">{match.bridgingTip}</p>
                  )}
                </div>

                {isExpanded && (
                  <div className="mt-3 p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-3 text-xs text-slate-700">
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">{s.gradeNuance}</p>
                      <p>{opp.gradeNote}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">{s.requiredDocs}</p>
                      <ul className="space-y-1 list-disc list-inside">
                        {opp.requiredDocuments.map((docItem) => (
                          <li key={docItem}>{docItem}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-2 border-t border-slate-200">
                      <p className="font-semibold text-slate-900 mb-1 inline-flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-teal-700" />
                        <span>{s.safeVerify}</span>
                      </p>
                      <p>{opp.officialVerifyGuide}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : opp.id)}
                  className="text-xs font-semibold text-slate-700 hover:text-slate-900 whitespace-nowrap"
                >
                  {isExpanded ? s.hideReq : s.showReq}
                </button>

                <a
                  href={opp.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span>{s.officialPage}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
