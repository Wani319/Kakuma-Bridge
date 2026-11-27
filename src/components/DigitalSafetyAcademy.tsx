import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Search, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { getLocalizedScamScenarios } from '../i18n/localizedContent';
import { TRANSLATIONS } from '../i18n/translations';
import { analyzeSuspiciousMessage } from '../utils/matching';

interface DigitalSafetyAcademyProps {
  isSignedIn: boolean;
  safetyQuizPassed: boolean;
  onPassSafetyQuiz: () => Promise<void>;
}

export const DigitalSafetyAcademy: React.FC<DigitalSafetyAcademyProps> = ({
  isSignedIn,
  safetyQuizPassed,
  onPassSafetyQuiz,
}) => {
  const { lang } = useI18n();
  const s = TRANSLATIONS[lang].safety;
  const scenarios = getLocalizedScamScenarios(lang);

  const [audienceFilter, setAudienceFilter] = useState<'All' | 'Student' | 'Organization'>('All');
  const [guesses, setGuesses] = useState<Record<string, 'scam' | 'safe'>>({});
  const [messageInput, setMessageInput] = useState('');
  const [savingBadge, setSavingBadge] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const visibleScenarios = scenarios.filter((sc) =>
    audienceFilter === 'All' ? true : sc.audience === audienceFilter
  );

  const correctCount = scenarios.filter((sc) => {
    const g = guesses[sc.id];
    if (!g) return false;
    return (g === 'scam') === sc.isScam;
  }).length;

  const allCorrect = correctCount === scenarios.length;
  const analysis = analyzeSuspiciousMessage(messageInput, lang);

  const riskLabel =
    analysis.riskLevel === 'High Risk'
      ? s.riskHigh
      : analysis.riskLevel === 'Caution'
      ? s.riskCaution
      : s.riskSafe;

  const handleRecordSafetyCompletion = async () => {
    if (!isSignedIn || !allCorrect) return;
    setSavingBadge(true);
    try {
      await onPassSafetyQuiz();
    } finally {
      setSavingBadge(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-12">
      {/* Header Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="lg:col-span-7 p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-amber-800 mb-2">{s.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">{s.title}</h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{s.desc}</p>
          </div>
          <div className="pt-6 mt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-700">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">{s.ruleGradTitle}</p>
              <p>{s.ruleGradBody}</p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <p className="font-semibold text-slate-900 mb-1">{s.ruleOrgTitle}</p>
              <p>{s.ruleOrgBody}</p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[220px] bg-slate-100">
          {!imgFailed ? (
            <img
              src="/src/assets/images/safety_mobile_verification_1795770864354.jpg"
              alt="Hands holding a smartphone verifying an official notification message beside a notebook"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-200 p-6">
              <ShieldCheck className="w-8 h-8 me-3 text-teal-400" />
              <span className="text-sm font-medium">{s.inspectorTitle}</span>
            </div>
          )}
        </div>
      </section>

      {/* Live Suspicious Message & Link Inspector */}
      <section className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{s.inspectorTitle}</h2>
            <p className="text-sm text-slate-600">{s.inspectorDesc}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              setMessageInput(
                'CONGRATULATIONS! Pay KES 1,500 processing fee to Paybill 522522 within 24 hours at http://bit.ly/dafi-apply and send your Refugee ID photo.'
              )
            }
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap self-start"
          >
            {s.tryExampleBtn}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-3">
            <label htmlFor="scam-inspector-input" className="block text-xs font-medium text-slate-700">
              {s.messageLabel}
            </label>
            <textarea
              id="scam-inspector-input"
              rows={5}
              value={messageInput}
              onChange={(e) => setMessageInput(e.target.value)}
              placeholder={s.messagePlaceholder}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-700"
            />
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">{s.diagnosticResult}</span>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                    analysis.riskLevel === 'High Risk'
                      ? 'text-red-700'
                      : analysis.riskLevel === 'Caution'
                      ? 'text-amber-700'
                      : 'text-teal-700'
                  }`}
                >
                  {analysis.riskLevel === 'High Risk' ? (
                    <ShieldAlert className="w-4 h-4" />
                  ) : analysis.riskLevel === 'Caution' ? (
                    <Search className="w-4 h-4" />
                  ) : (
                    <ShieldCheck className="w-4 h-4" />
                  )}
                  <span>{riskLabel}</span>
                </span>
              </div>

              <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                {analysis.findings.map((finding) => (
                  <li key={finding} className="pb-2 border-b border-slate-200 last:border-0 last:pb-0">
                    {finding}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-xs font-medium text-slate-900 pt-2 border-t border-slate-200">
              {s.nextStepPrefix} {analysis.guidance}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Scam Spotter Simulator */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 tabular-nums">
              {s.drillTitle} ({correctCount}/{scenarios.length})
            </h2>
            <p className="text-sm text-slate-600">{s.drillDesc}</p>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            {(['All', 'Student', 'Organization'] as const).map((aud) => (
              <button
                key={aud}
                type="button"
                onClick={() => setAudienceFilter(aud)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                  audienceFilter === aud
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {aud === 'All'
                  ? s.filterAllCases
                  : aud === 'Student'
                  ? s.filterStudents
                  : s.filterOrgs}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleScenarios.map((scenario) => {
            const guess = guesses[scenario.id];
            const answered = guess !== undefined;
            const isCorrect = answered && (guess === 'scam') === scenario.isScam;
            const audLabel =
              scenario.audience === 'Student' ? s.filterStudents : s.filterOrgs;

            return (
              <div
                key={scenario.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>
                      {audLabel} · {scenario.channel}
                    </span>
                    <span className="font-mono" dir="ltr">
                      {scenario.senderLabel}
                    </span>
                  </div>

                  <p className="text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed">
                    “{scenario.messageText}”
                  </p>
                </div>

                {!answered ? (
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setGuesses((prev) => ({ ...prev, [scenario.id]: 'scam' }))}
                      className="flex-1 px-4 py-2.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 transition-colors whitespace-nowrap"
                    >
                      {s.btnReportScam}
                    </button>
                    <button
                      type="button"
                      onClick={() => setGuesses((prev) => ({ ...prev, [scenario.id]: 'safe' }))}
                      className="flex-1 px-4 py-2.5 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap"
                    >
                      {s.btnMarkSafe}
                    </button>
                  </div>
                ) : (
                  <div
                    className={`p-4 rounded-lg border text-xs space-y-2 ${
                      isCorrect
                        ? 'bg-teal-50/60 border-teal-200 text-slate-800'
                        : 'bg-amber-50/70 border-amber-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-semibold">
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      )}
                      <span>
                        {isCorrect ? s.correctPrefix : s.reviewPrefix}{' '}
                        {scenario.isScam ? s.isScamText : s.isSafeText}
                      </span>
                    </div>
                    <p className="leading-relaxed">{scenario.lesson}</p>
                    {scenario.redFlags.length > 0 && (
                      <p className="text-slate-600">
                        {s.signalsPrefix} {scenario.redFlags.join(' · ')}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {allCorrect && (
          <div className="bg-white border border-teal-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-900 tabular-nums">
                {scenarios.length} / {scenarios.length} {s.allVerifiedTitle}
              </p>
              <p className="text-xs text-slate-600">
                {safetyQuizPassed ? s.safetySavedDesc : s.safetySavePromptDesc}
              </p>
            </div>
            {isSignedIn && !safetyQuizPassed && (
              <button
                type="button"
                disabled={savingBadge}
                onClick={handleRecordSafetyCompletion}
                className="px-4 py-2.5 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 whitespace-nowrap"
              >
                {savingBadge ? s.savingBtn : s.saveSafetyBtn}
              </button>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
