import React, { useMemo, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Mail,
  Send,
  Shield,
  Smartphone,
} from 'lucide-react';
import { ACCREDITED_OPPORTUNITIES } from '../data/accreditedOpportunities';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CAMP_ZONES,
  CAREER_TRACKS,
  KCSE_GRADES,
  gradeToPoints,
  type AlertChannel,
  type BlindProgram,
  type CampZone,
  type CareerTrack,
  type EligibilityAlert,
  type KcseGrade,
  type ProgramApplication,
  type StudentProfile,
} from '../types/domain';
import {
  evaluateAccreditedOpportunity,
  evaluateStudentEligibility,
} from '../utils/matching';
import type { ActiveTab } from './Header';

interface StudentWorkspaceProps {
  userEmail: string;
  userName: string;
  profile: StudentProfile | null;
  programs: BlindProgram[];
  applications: ProgramApplication[];
  alerts: EligibilityAlert[];
  onSaveProfile: (data: {
    fullName: string;
    email: string;
    phone: string;
    campZone: CampZone;
    kcseGrade: KcseGrade;
    careerTrack: CareerTrack;
    hasRefugeeId: boolean;
    hasKcseSlip: boolean;
    hasTravelDoc: boolean;
    alertPreference: AlertChannel;
  }) => Promise<void>;
  onRefreshMatches: () => Promise<number>;
  onApplyProgram: (program: BlindProgram, motivationNote: string) => Promise<void>;
  onMarkAlertRead: (alertId: string) => Promise<void>;
  onNavigateTab: (tab: ActiveTab) => void;
}

export const StudentWorkspace: React.FC<StudentWorkspaceProps> = ({
  userEmail,
  userName,
  profile,
  programs,
  applications,
  alerts,
  onSaveProfile,
  onRefreshMatches,
  onApplyProgram,
  onMarkAlertRead,
  onNavigateTab,
}) => {
  const { lang } = useI18n();
  const t = TRANSLATIONS[lang];
  const s = t.student;

  const [fullName, setFullName] = useState(profile?.fullName || userName || '');
  const [email, setEmail] = useState(profile?.email || userEmail || '');
  const [phone, setPhone] = useState(profile?.phone || '+254712000412');
  const [campZone, setCampZone] = useState<CampZone>(profile?.campZone || 'Kakuma 1');
  const [kcseGrade, setKcseGrade] = useState<KcseGrade>(profile?.kcseGrade || 'D+');
  const [careerTrack, setCareerTrack] = useState<CareerTrack>(
    profile?.careerTrack || 'Renewable Energy & Trades'
  );
  const [hasRefugeeId, setHasRefugeeId] = useState(profile?.hasRefugeeId ?? true);
  const [hasKcseSlip, setHasKcseSlip] = useState(profile?.hasKcseSlip ?? true);
  const [hasTravelDoc, setHasTravelDoc] = useState(profile?.hasTravelDoc ?? false);
  const [alertPreference, setAlertPreference] = useState<AlertChannel>(
    profile?.alertPreference || 'Both'
  );

  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);
  const [filterMode, setFilterMode] = useState<'all' | 'eligible' | 'no-travel-doc'>('all');
  const [selectedAlertId, setSelectedAlertId] = useState<string | null>(null);
  const [previewChannel, setPreviewChannel] = useState<'SMS' | 'Email'>('SMS');
  const [applyingProgramId, setApplyingProgramId] = useState<string | null>(null);
  const [motivationNote, setMotivationNote] = useState('');
  const [submittingApp, setSubmittingApp] = useState(false);

  const completedModulesCount = profile?.completedModules.length ?? 0;

  const candidateSnapshot = useMemo(
    () => ({
      kcseGrade: profile?.kcseGrade ?? kcseGrade,
      kcsePoints: profile?.kcsePoints ?? gradeToPoints(kcseGrade),
      careerTrack: profile?.careerTrack ?? careerTrack,
      hasRefugeeId: profile?.hasRefugeeId ?? hasRefugeeId,
      hasTravelDoc: profile?.hasTravelDoc ?? hasTravelDoc,
      completedModulesCount,
    }),
    [profile, kcseGrade, careerTrack, hasRefugeeId, hasTravelDoc, completedModulesCount]
  );

  const evaluatedPrograms = useMemo(() => {
    return programs.map((prog) => ({
      program: prog,
      match: evaluateStudentEligibility(candidateSnapshot, prog, lang),
      applied: applications.some((a) => a.programId === prog.id),
    }));
  }, [programs, candidateSnapshot, applications, lang]);

  const filteredPrograms = evaluatedPrograms.filter((item) => {
    if (filterMode === 'eligible') return item.match.eligible;
    if (filterMode === 'no-travel-doc') return !item.program.requiresTravelDoc;
    return true;
  });

  const activeAlert = alerts.find((a) => a.id === selectedAlertId) ?? alerts[0] ?? null;

  const handleProfileSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
      setProfileNotice(t.signIn.errName);
      return;
    }
    if (phone.trim().length < 7) {
      setProfileNotice(t.signIn.errPhone);
      return;
    }

    setSavingProfile(true);
    setProfileNotice(null);
    try {
      await onSaveProfile({
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        campZone,
        kcseGrade,
        careerTrack,
        hasRefugeeId,
        hasKcseSlip,
        hasTravelDoc,
        alertPreference,
      });
      const newAlertsCount = await onRefreshMatches();
      setProfileNotice(
        lang === 'sw'
          ? newAlertsCount > 0
            ? `Wasifu umehifadhiwa na arifa ${newAlertsCount} mpya za ustahiki zimetumwa.`
            : 'Wasifu umehifadhiwa na fursa zinazolingana zimesasishwa.'
          : lang === 'ar'
          ? newAlertsCount > 0
            ? `تم حفظ الملف وإرسال ${newAlertsCount} تنبيهات أهلية جديدة.`
            : 'تم حفظ الملف وتحديث نتائج المطابقة.'
          : newAlertsCount > 0
          ? `Profile saved and ${newAlertsCount} new eligibility alert${newAlertsCount > 1 ? 's' : ''} sent.`
          : 'Profile saved and eligibility matches refreshed.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleOpenApply = (program: BlindProgram) => {
    setApplyingProgramId(program.id);
    const localizedTrack = t.domains.tracks[careerTrack] || careerTrack;
    setMotivationNote(
      lang === 'sw'
        ? `Mimi ni mhitimu wa Kidato cha Nne (${candidateSnapshot.kcseGrade}) katika ${campZone} nikifuatilia ${localizedTrack} na niko tayari kuhudhuria kikamilifu.`
        : lang === 'ar'
        ? `أنا خريج ثانوية (${candidateSnapshot.kcseGrade}) في ${campZone} أسعى لمسار ${localizedTrack} ومستعد للالتزام الكامل.`
        : `I am a Form Four graduate (${candidateSnapshot.kcseGrade}) in ${campZone} pursuing ${careerTrack} and ready to commit full-time.`
    );
  };

  const handleSubmitApplication = async (program: BlindProgram) => {
    if (motivationNote.trim().length < 5) return;
    setSubmittingApp(true);
    try {
      await onApplyProgram(program, motivationNote.trim());
      setApplyingProgramId(null);
      setMotivationNote('');
    } finally {
      setSubmittingApp(false);
    }
  };

  const eligibleCount = evaluatedPrograms.filter((p) => p.match.eligible).length;
  const accreditedEligibleCount = useMemo(
    () =>
      ACCREDITED_OPPORTUNITIES.filter(
        (opp) => evaluateAccreditedOpportunity(candidateSnapshot, opp, lang).eligible
      ).length,
    [candidateSnapshot, lang]
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">
      {/* Accredited Directory Callout */}
      <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-900">
            {s.calloutTitlePrefix}{' '}
            <span className="font-mono text-teal-800 tabular-nums">
              {accreditedEligibleCount} {s.calloutOf} {ACCREDITED_OPPORTUNITIES.length}
            </span>{' '}
            {s.calloutTitleSuffix}
          </p>
          <p className="text-xs text-slate-600 mt-0.5">{s.calloutDesc}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigateTab('accredited')}
          className="px-4 py-2 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap self-start sm:self-center"
        >
          {s.inspectAccredited}
        </button>
      </div>

      {/* Graduate Readiness Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiGradeTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">
            {profile ? profile.kcseGrade : s.setupNeeded}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {profile ? `${profile.campZone} · ${profile.aliasCode}` : s.completeProfileBelow}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiEligibleTitle}</p>
          <p className="text-2xl font-bold text-teal-800 tabular-nums">{eligibleCount}</p>
          <p className="text-xs text-slate-600 mt-1">
            {s.matchedOutOf} {programs.length} {s.openBlindCohorts}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiAlertsTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{alerts.length}</p>
          <p className="text-xs text-slate-600 mt-1">
            {s.sentVia}{' '}
            {t.domains.channels[profile?.alertPreference ?? alertPreference] ||
              profile?.alertPreference ||
              alertPreference}
          </p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiSkillsTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums" dir="ltr">
            {completedModulesCount} / 4
          </p>
          <button
            type="button"
            onClick={() => onNavigateTab('skills')}
            className="text-xs font-semibold text-teal-700 hover:text-teal-800 mt-1"
          >
            {s.openLearningHub}
          </button>
        </div>
      </div>

      {/* Main Split: Profile Setup & Automated Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Student Profile Form */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{s.profileTitle}</h2>
            <p className="text-xs text-slate-600 mt-1">{s.profileDesc}</p>
          </div>

          <form onSubmit={handleProfileSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.fullName}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.campSection}
                </label>
                <select
                  value={campZone}
                  onChange={(e) => setCampZone(e.target.value as CampZone)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {CAMP_ZONES.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.kcseMeanGrade}
                </label>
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
                  {s.careerDream}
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
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.smsPhone}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+254712000412"
                  dir="ltr"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.alertPref}
                </label>
                <select
                  value={alertPreference}
                  onChange={(e) => setAlertPreference(e.target.value as AlertChannel)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="SMS">{s.prefSmsOnly}</option>
                  <option value="Both">{s.prefBoth}</option>
                  <option value="Email">{s.prefEmailOnly}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.emailLabel}
              </label>
              <input
                type="email"
                required={alertPreference !== 'SMS'}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={s.emailPlaceholder}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-medium text-slate-700">{s.docsAvailable}</p>
              <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasKcseSlip}
                  onChange={(e) => setHasKcseSlip(e.target.checked)}
                  className="accent-teal-700"
                />
                <span>{s.docKcseSlip}</span>
              </label>
              <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasRefugeeId}
                  onChange={(e) => setHasRefugeeId(e.target.checked)}
                  className="accent-teal-700"
                />
                <span>{s.docRefugeeId}</span>
              </label>
              <label className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={hasTravelDoc}
                  onChange={(e) => setHasTravelDoc(e.target.checked)}
                  className="accent-teal-700"
                />
                <span>{s.docTravelDoc}</span>
              </label>
            </div>

            {profileNotice && (
              <p className="text-xs text-teal-800 bg-teal-50 border border-teal-200 rounded-lg px-3.5 py-2.5">
                {profileNotice}
              </p>
            )}

            <button
              type="submit"
              disabled={savingProfile}
              className="w-full px-4 py-2.5 text-sm font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors min-h-[42px]"
            >
              {savingProfile ? s.savingMatching : s.saveProfileBtn}
            </button>
          </form>
        </section>

        {/* Automated Eligibility Alerts & Live SMS / Email Dispatch Preview */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">{s.alertsTitle}</h2>
                <p className="text-xs text-slate-600">{s.alertsDesc}</p>
              </div>
              {profile && (
                <button
                  type="button"
                  onClick={async () => {
                    const count = await onRefreshMatches();
                    setProfileNotice(
                      lang === 'sw'
                        ? count > 0
                          ? `Arifa ${count} mpya za ustahiki zimetumwa.`
                          : 'Programu zote zinazokufaa tayari zina arifa.'
                        : lang === 'ar'
                        ? count > 0
                          ? `تم إرسال ${count} تنبيهات أهلية جديدة.`
                          : 'جميع البرامج المؤهلة لديها تنبيهات نشطة بالفعل.'
                        : count > 0
                        ? `Dispatched ${count} new eligibility alert${count > 1 ? 's' : ''}.`
                        : 'All eligible programs already have active alerts.'
                    );
                  }}
                  className="px-3.5 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors whitespace-nowrap"
                >
                  {s.checkNewAlerts}
                </button>
              )}
            </div>

            {alerts.length === 0 ? (
              <div className="p-8 bg-slate-50 border border-slate-200 rounded-xl text-center space-y-2">
                <Bell className="w-6 h-6 text-slate-400 mx-auto" />
                <p className="text-sm font-medium text-slate-900">{s.noAlertsTitle}</p>
                <p className="text-xs text-slate-600 max-w-md mx-auto">{s.noAlertsDesc}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Alert List */}
                <div className="md:col-span-5 space-y-2 max-h-[340px] overflow-y-auto pe-1">
                  {alerts.map((al) => {
                    const isSelected = activeAlert?.id === al.id;
                    const channelLabel = t.domains.channels[al.channel] || al.channel;
                    const statusLabel = t.domains.statuses[al.status] || al.status.toUpperCase();
                    return (
                      <button
                        key={al.id}
                        type="button"
                        onClick={() => {
                          setSelectedAlertId(al.id);
                          if (al.status === 'sent') {
                            void onMarkAlertRead(al.id);
                          }
                        }}
                        className={`w-full text-start p-3.5 rounded-lg border transition-colors ${
                          isSelected
                            ? 'border-teal-700 bg-teal-50/40'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <p className="text-xs text-slate-500 mb-0.5 font-mono tabular-nums">
                          {al.blindRefCode} · {channelLabel} · {statusLabel}
                        </p>
                        <p className="text-sm font-semibold text-slate-900 line-clamp-1">
                          {al.programTitle}
                        </p>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{al.matchReason}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Live SMS / Email Dispatch Preview */}
                {activeAlert && (
                  <div className="md:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-600 font-mono">
                          {s.toLabel} {activeAlert.recipientMasked}
                        </span>
                        <div className="flex items-center gap-1 p-0.5 bg-slate-200 rounded-md">
                          <button
                            type="button"
                            onClick={() => setPreviewChannel('SMS')}
                            className={`px-2.5 py-1 text-xs font-medium rounded inline-flex items-center gap-1 ${
                              previewChannel === 'SMS'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600'
                            }`}
                          >
                            <Smartphone className="w-3.5 h-3.5" />
                            <span>{t.domains.channels.SMS}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setPreviewChannel('Email')}
                            className={`px-2.5 py-1 text-xs font-medium rounded inline-flex items-center gap-1 ${
                              previewChannel === 'Email'
                                ? 'bg-white text-slate-900 shadow-sm'
                                : 'text-slate-600'
                            }`}
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>{t.domains.channels.Email}</span>
                          </button>
                        </div>
                      </div>

                      {previewChannel === 'SMS' ? (
                        <div
                          className="bg-slate-900 text-slate-100 rounded-lg p-4 font-mono text-xs leading-relaxed space-y-2"
                          dir="ltr"
                        >
                          <p className="text-teal-300">{s.smsFrom}</p>
                          <p>{activeAlert.smsBody}</p>
                          <p className="text-slate-400 text-[11px] tabular-nums">
                            {activeAlert.smsBody.length} {s.charsLabel}
                          </p>
                        </div>
                      ) : (
                        <div className="bg-white border border-slate-200 rounded-lg p-4 text-xs text-slate-700 space-y-2">
                          <p className="font-semibold text-slate-900">
                            {s.subjectLabel} {activeAlert.emailSubject}
                          </p>
                          <p className="whitespace-pre-line leading-relaxed">
                            {activeAlert.emailBody}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-slate-200 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        {s.orgShielded} ({activeAlert.blindRefCode})
                      </span>
                      {applications.some((a) => a.programId === activeAlert.programId) ? (
                        <span className="text-xs font-semibold text-teal-700 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{s.appliedBadge}</span>
                        </span>
                      ) : (
                        (() => {
                          const targetProg = programs.find((p) => p.id === activeAlert.programId);
                          return targetProg ? (
                            <button
                              type="button"
                              onClick={() => handleOpenApply(targetProg)}
                              className="px-3.5 py-2 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 whitespace-nowrap"
                            >
                              {s.applyNow}
                            </button>
                          ) : null;
                        })()
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Blind-Matched Opportunities Catalog */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{s.catalogTitle}</h2>
            <p className="text-sm text-slate-600">{s.catalogDesc}</p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filterMode === 'all' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {s.filterAllOpen} ({evaluatedPrograms.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('eligible')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filterMode === 'eligible' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {s.filterEligibleNow} ({eligibleCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterMode('no-travel-doc')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                filterMode === 'no-travel-doc'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              {s.filterNoTravelDoc}
            </button>
          </div>
        </div>

        {filteredPrograms.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-slate-900">{s.noMatchTitle}</p>
            <p className="text-xs text-slate-600 max-w-md mx-auto">{s.noMatchDesc}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPrograms.map(({ program, match, applied }) => {
              const seatsLeft = Math.max(0, program.targetQuota - program.enrolledCount);
              const isApplyingHere = applyingProgramId === program.id;
              const catLabel = t.domains.categories[program.category] || program.category;

              return (
                <div
                  key={program.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {catLabel} · {program.durationWeeks} {s.weeksLabel} · {s.anonPartner} (
                        <span className="font-mono">{program.blindRefCode}</span>)
                      </span>
                      <span
                        className={`font-semibold whitespace-nowrap ${
                          match.eligible ? 'text-teal-700' : 'text-amber-700'
                        }`}
                      >
                        {match.eligible ? s.eligibleLabel : s.actionNeededLabel}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900">{program.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{program.description}</p>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 pt-1 font-mono tabular-nums">
                      <span>
                        {s.minKcse} {program.minKcseGrade}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {s.seatsOpen} {seatsLeft}/{program.targetQuota}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {program.requiresTravelDoc ? s.travelDocRequired : s.noTravelDocNeeded}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {s.skillsLabel} {program.requiredSkillsCount}
                        {s.modulesSuffix}
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs">
                      {match.matchedReasons.map((r) => (
                        <p key={r} className="text-teal-800">
                          ✓ {r}
                        </p>
                      ))}
                      {match.blockers.map((b) => (
                        <p key={b} className="text-amber-800">
                          • {b}
                        </p>
                      ))}
                      {match.bridgingTip && (
                        <p className="text-slate-600 italic pt-1">{match.bridgingTip}</p>
                      )}
                    </div>
                  </div>

                  {isApplyingHere ? (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-3">
                      <label className="block text-xs font-medium text-slate-700">
                        {s.motivationLabel}
                      </label>
                      <textarea
                        rows={3}
                        value={motivationNote}
                        onChange={(e) => setMotivationNote(e.target.value)}
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setApplyingProgramId(null)}
                          className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900"
                        >
                          {s.cancel}
                        </button>
                        <button
                          type="button"
                          disabled={submittingApp || motivationNote.trim().length < 5}
                          onClick={() => handleSubmitApplication(program)}
                          className="px-4 py-1.5 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 inline-flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{submittingApp ? s.submitting : s.confirmApp}</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
                      <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                        <Shield className="w-3.5 h-3.5 text-slate-400" />
                        <span>{s.blindVerified}</span>
                      </span>

                      {applied ? (
                        <span className="text-xs font-semibold text-teal-700 inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{s.appSubmitted}</span>
                        </span>
                      ) : !profile ? (
                        <span className="text-xs text-slate-500">{s.saveProfileToApply}</span>
                      ) : (
                        <button
                          type="button"
                          disabled={!match.eligible}
                          onClick={() => handleOpenApply(program)}
                          className="px-4 py-2 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-500 transition-colors whitespace-nowrap"
                        >
                          {match.eligible ? s.applyToCohort : s.criteriaNotMet}
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Applications Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">{s.myAppsTitle}</h2>
        </div>
        {applications.length === 0 ? (
          <p className="px-6 py-6 text-xs text-slate-500">{s.noAppsText}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-3 font-medium text-start">{s.colRef}</th>
                  <th className="px-6 py-3 font-medium text-start">{s.colTitle}</th>
                  <th className="px-6 py-3 font-medium text-start">{s.colChannel}</th>
                  <th className="px-6 py-3 font-medium text-start">{s.colStatus}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-mono tabular-nums">{app.blindRefCode}</td>
                    <td className="px-6 py-3.5 font-medium text-slate-900">{app.programTitle}</td>
                    <td className="px-6 py-3.5">
                      {t.domains.channels[app.contactChannel] || app.contactChannel}
                    </td>
                    <td className="px-6 py-3.5 font-semibold text-teal-800">
                      {t.domains.statuses[app.status] || app.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
