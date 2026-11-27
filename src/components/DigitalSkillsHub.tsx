import React, { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, Lock } from 'lucide-react';
import type { SkillModule } from '../data/curriculum';
import { useI18n } from '../i18n/I18nContext';
import { getLocalizedSkillModules } from '../i18n/localizedContent';
import { TRANSLATIONS } from '../i18n/translations';

interface DigitalSkillsHubProps {
  isSignedIn: boolean;
  completedModuleIds: string[];
  onCompleteModule: (moduleId: string) => Promise<void>;
  onRequireSignIn: () => void;
}

export const DigitalSkillsHub: React.FC<DigitalSkillsHubProps> = ({
  isSignedIn,
  completedModuleIds,
  onCompleteModule,
  onRequireSignIn,
}) => {
  const { lang, isRtl } = useI18n();
  const s = TRANSLATIONS[lang].skills;
  const modules = getLocalizedSkillModules(lang);

  const [selectedId, setSelectedId] = useState<string>(modules[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizFeedback, setQuizFeedback] = useState<{ text: string; ok: boolean } | null>(null);
  const [saving, setSaving] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const activeModule: SkillModule = modules.find((m) => m.id === selectedId) ?? modules[0];
  const isCompleted = completedModuleIds.includes(activeModule.id);

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [`${activeModule.id}:${questionId}`]: optionIndex }));
    setQuizFeedback(null);
  };

  const handleSubmitQuiz = async () => {
    const unanswered = activeModule.quiz.some(
      (q) => answers[`${activeModule.id}:${q.id}`] === undefined
    );
    if (unanswered) {
      setQuizFeedback({ text: s.msgUnanswered, ok: false });
      return;
    }

    const wrong = activeModule.quiz.find(
      (q) => answers[`${activeModule.id}:${q.id}`] !== q.correctIndex
    );
    if (wrong) {
      setQuizFeedback({ text: `${s.msgReviewPrefix} ${wrong.explanation}`, ok: false });
      return;
    }

    if (!isSignedIn) {
      setQuizFeedback({ text: s.msgPassSignIn, ok: true });
      return;
    }

    setSaving(true);
    try {
      await onCompleteModule(activeModule.id);
      setQuizFeedback({ text: s.msgPassSaved, ok: true });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-10">
      {/* Header Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="lg:col-span-7 p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-teal-800 mb-2">{s.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">{s.title}</h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">{s.desc}</p>
          </div>
          <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-6 text-sm">
            <div>
              <span className="text-slate-500">{s.modulesCompleted} </span>
              <span className="font-mono font-semibold text-slate-900 tabular-nums">
                {completedModuleIds.length} / {modules.length}
              </span>
            </div>
            {!isSignedIn && (
              <button
                type="button"
                onClick={onRequireSignIn}
                className="text-xs font-semibold text-teal-700 hover:text-teal-800 inline-flex items-center gap-1 whitespace-nowrap"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{s.signInToSave}</span>
              </button>
            )}
          </div>
        </div>
        <div className="lg:col-span-5 min-h-[220px] bg-slate-100">
          {!imgFailed ? (
            <img
              src="/src/assets/images/skills_digital_hub_1795770863830.jpg"
              alt="Young East African student practicing computer and digital skills at a wooden desk in a sunlit classroom"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-slate-800 flex items-center justify-center text-slate-200 p-6">
              <BookOpen className="w-8 h-8 me-3 text-teal-400" />
              <span className="text-sm font-medium">{s.kicker}</span>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Module Selector */}
        <aside className="lg:col-span-4 space-y-3">
          {modules.map((mod) => {
            const done = completedModuleIds.includes(mod.id);
            const active = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => {
                  setSelectedId(mod.id);
                  setQuizFeedback(null);
                }}
                className={`w-full text-start p-5 rounded-xl border transition-colors flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-white border-teal-700 ring-1 ring-teal-700'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <p className="text-xs text-slate-500 mb-1 tabular-nums">
                    {mod.number}. {mod.durationMinutes} {s.minLabel} ·{' '}
                    {done ? s.completedLabel : s.readyLabel}
                  </p>
                  <p className="text-sm font-semibold text-slate-900">{mod.title}</p>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
                ) : (
                  <ChevronRight
                    className={`w-4 h-4 text-slate-400 shrink-0 mt-1 ${isRtl ? 'rotate-180' : ''}`}
                  />
                )}
              </button>
            );
          })}
        </aside>

        {/* Right Lesson + Quiz Deck */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-8 space-y-8">
          <div className="border-b border-slate-100 pb-6">
            <p className="text-xs text-slate-500 mb-1 tabular-nums">
              {s.modulePrefix} {activeModule.number} · {activeModule.durationMinutes} {s.minutesWord}{' '}
              · {isCompleted ? s.completedLabel : s.inProgressLabel}
            </p>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">{activeModule.title}</h2>
            <p className="text-sm text-slate-600">{activeModule.outcome}</p>
          </div>

          <div className="space-y-6">
            {activeModule.lessons.map((lesson, idx) => (
              <div key={lesson.heading} className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">
                  {idx + 1}. {lesson.heading}
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed">{lesson.body}</p>
                <p className="text-xs text-teal-800 bg-teal-50/60 border border-teal-200 rounded-lg px-4 py-2.5">
                  {s.fieldTipPrefix} {lesson.practicalTip}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-200 pt-6 space-y-5">
            <div>
              <h3 className="text-base font-semibold text-slate-900">{s.quizTitle}</h3>
              <p className="text-xs text-slate-500">{s.quizDesc}</p>
            </div>

            {activeModule.quiz.map((q, qIdx) => (
              <div key={q.id} className="space-y-2.5">
                <p className="text-sm font-medium text-slate-900">
                  {qIdx + 1}. {q.question}
                </p>
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const checked = answers[`${activeModule.id}:${q.id}`] === oIdx;
                    return (
                      <label
                        key={opt}
                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer text-sm transition-colors ${
                          checked
                            ? 'border-teal-700 bg-teal-50/40 text-slate-900'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name={`${activeModule.id}-${q.id}`}
                          checked={checked}
                          onChange={() => handleSelectOption(q.id, oIdx)}
                          className="mt-0.5 accent-teal-700"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            ))}

            {quizFeedback && (
              <div
                className={`p-4 rounded-lg border text-sm ${
                  quizFeedback.ok
                    ? 'bg-teal-50 border-teal-200 text-teal-900'
                    : 'bg-amber-50 border-amber-200 text-amber-900'
                }`}
              >
                {quizFeedback.text}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={saving}
                onClick={handleSubmitQuiz}
                className="px-5 py-2.5 text-sm font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors whitespace-nowrap min-h-[42px]"
              >
                {saving
                  ? s.savingProgress
                  : isCompleted
                  ? s.reverifyMastery
                  : s.completeAndSave}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
