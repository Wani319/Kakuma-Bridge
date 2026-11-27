import React, { useEffect, useMemo, useState } from 'react';
import { BellRing, CheckCircle2, Lock, LogIn, LogOut, Plus, Users } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CAREER_TRACKS,
  KCSE_GRADES,
  PROGRAM_CATEGORIES,
  type AlertChannel,
  type ApplicationStatus,
  type BlindProgram,
  type CareerTrack,
  type KcseGrade,
  type OrganizationPrivate,
  type ProgramApplication,
  type ProgramCategory,
  type StudentReadiness,
} from '../types/domain';
import { evaluateStudentEligibility } from '../utils/matching';

interface OrganizationWorkspaceProps {
  userEmail: string;
  userName: string;
  isCloudPartner: boolean;
  partnerAccountLabel: string;
  orgProfile: OrganizationPrivate | null;
  myPrograms: BlindProgram[];
  allReadiness: StudentReadiness[];
  incomingApplications: ProgramApplication[];
  onSaveOrgProfile: (data: {
    orgName: string;
    coordinatorName: string;
    coordinatorEmail: string;
    coordinatorPhone: string;
    campOfficeZone: string;
  }) => Promise<void>;
  onCreateProgram: (data: {
    title: string;
    category: ProgramCategory;
    description: string;
    careerTrack: CareerTrack | 'All Tracks';
    targetQuota: number;
    minKcseGrade: KcseGrade;
    requiresRefugeeId: boolean;
    requiresTravelDoc: boolean;
    requiredSkillsCount: number;
    durationWeeks: number;
    alertChannel: AlertChannel;
  }) => Promise<void>;
  onSeedSamplePrograms: () => Promise<void>;
  onDispatchBatchAlerts: (program: BlindProgram, candidates: StudentReadiness[]) => Promise<number>;
  onUpdateApplicationStatus: (
    application: ProgramApplication,
    nextStatus: ApplicationStatus
  ) => Promise<void>;
  onPartnerGoogleSignIn: () => Promise<void>;
  onPartnerSignOut: () => Promise<void>;
}

export const OrganizationWorkspace: React.FC<OrganizationWorkspaceProps> = ({
  userEmail,
  userName,
  isCloudPartner,
  partnerAccountLabel,
  orgProfile,
  myPrograms,
  allReadiness,
  incomingApplications,
  onSaveOrgProfile,
  onCreateProgram,
  onSeedSamplePrograms,
  onDispatchBatchAlerts,
  onUpdateApplicationStatus,
  onPartnerGoogleSignIn,
  onPartnerSignOut,
}) => {
  const { lang } = useI18n();
  const t = TRANSLATIONS[lang];
  const s = t.org;

  const [orgName, setOrgName] = useState(
    orgProfile?.orgName || 'Turkana Technical Bridging Partner'
  );
  const [coordinatorName, setCoordinatorName] = useState(
    orgProfile?.coordinatorName || userName || ''
  );
  const [coordinatorEmail, setCoordinatorEmail] = useState(
    orgProfile?.coordinatorEmail || userEmail || ''
  );
  const [coordinatorPhone, setCoordinatorPhone] = useState(
    orgProfile?.coordinatorPhone || '+254720000199'
  );
  const [campOfficeZone, setCampOfficeZone] = useState(
    orgProfile?.campOfficeZone || 'Kakuma 1 Compound'
  );
  const [savingOrg, setSavingOrg] = useState(false);

  useEffect(() => {
    if (orgProfile) {
      setOrgName(orgProfile.orgName);
      setCoordinatorName(orgProfile.coordinatorName);
      setCoordinatorEmail(orgProfile.coordinatorEmail);
      setCoordinatorPhone(orgProfile.coordinatorPhone);
      setCampOfficeZone(orgProfile.campOfficeZone);
    } else {
      setCoordinatorName(userName || '');
      setCoordinatorEmail(userEmail || '');
    }
  }, [orgProfile, userName, userEmail]);

  // Program creation form
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProgramCategory>('Bridging Course');
  const [careerTrack, setCareerTrack] = useState<CareerTrack | 'All Tracks'>('All Tracks');
  const [description, setDescription] = useState('');
  const [targetQuota, setTargetQuota] = useState(25);
  const [minKcseGrade, setMinKcseGrade] = useState<KcseGrade>('D+');
  const [requiresRefugeeId, setRequiresRefugeeId] = useState(true);
  const [requiresTravelDoc, setRequiresTravelDoc] = useState(false);
  const [requiredSkillsCount, setRequiredSkillsCount] = useState(1);
  const [durationWeeks, setDurationWeeks] = useState(12);
  const [alertChannel, setAlertChannel] = useState<AlertChannel>('Both');
  const [creatingProg, setCreatingProg] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const [selectedProgramId, setSelectedProgramId] = useState<string>(myPrograms[0]?.id || '');

  const activeProgram =
    myPrograms.find((p) => p.id === selectedProgramId) ?? myPrograms[0] ?? null;

  const matchedCandidates = useMemo(() => {
    if (!activeProgram) return [];
    return allReadiness.filter((candidate) => {
      const res = evaluateStudentEligibility(candidate, activeProgram, lang);
      return res.eligible;
    });
  }, [activeProgram, allReadiness, lang]);

  const handleOrgSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (orgName.trim().length < 2 || coordinatorName.trim().length < 2) return;
    setSavingOrg(true);
    setNotice(null);
    try {
      await onSaveOrgProfile({
        orgName: orgName.trim(),
        coordinatorName: coordinatorName.trim(),
        coordinatorEmail: coordinatorEmail.trim(),
        coordinatorPhone: coordinatorPhone.trim(),
        campOfficeZone: campOfficeZone.trim(),
      });
      setNotice(
        lang === 'sw'
          ? 'Wasifu wa siri wa shirika umehifadhiwa. Utambulisho wenu unabaki siri kwenye orodha zote.'
          : lang === 'ar'
          ? 'تم حفظ الملف السري للمنظمة. تبقى هويتكم مخفية عن جميع القوائم العامة.'
          : 'Confidential partner profile saved. Your organization identity remains hidden from all public listings.'
      );
    } finally {
      setSavingOrg(false);
    }
  };

  const handleProgramSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orgProfile) {
      setNotice(
        lang === 'sw'
          ? 'Tafadhali hifadhi wasifu wa siri wa shirika kwanza kabla ya kuchapisha.'
          : lang === 'ar'
          ? 'يرجى حفظ الملف السري للمنظمة أولاً قبل النشر.'
          : 'Please save your confidential organization profile first before publishing.'
      );
      return;
    }
    if (title.trim().length < 4 || description.trim().length < 10) {
      setNotice(
        lang === 'sw'
          ? 'Weka jina la programu (herufi 4+) na maelezo (herufi 10+).'
          : lang === 'ar'
          ? 'أدخل عنوان برنامج واضح (4 أحرف+) ووصفاً (10 أحرف+).'
          : 'Enter a clear program title (4+ chars) and description (10+ chars).'
      );
      return;
    }
    setCreatingProg(true);
    setNotice(null);
    try {
      await onCreateProgram({
        title: title.trim(),
        category,
        description: description.trim(),
        careerTrack,
        targetQuota: Number(targetQuota),
        minKcseGrade,
        requiresRefugeeId,
        requiresTravelDoc,
        requiredSkillsCount: Number(requiredSkillsCount),
        durationWeeks: Number(durationWeeks),
        alertChannel,
      });
      setTitle('');
      setDescription('');
      setNotice(
        lang === 'sw'
          ? 'Fursa ya siri imechapishwa. Wanafunzi wanaona namba ya kumbukumbu pekee.'
          : lang === 'ar'
          ? 'تم نشر الفرصة السرية. يرى الطلاب الرمز المرجعي المجهول فقط.'
          : 'Blind opportunity published. Students only see the anonymous reference code.'
      );
    } finally {
      setCreatingProg(false);
    }
  };

  const handleBatchAlert = async () => {
    if (!activeProgram || matchedCandidates.length === 0) return;
    const sentCount = await onDispatchBatchAlerts(activeProgram, matchedCandidates);
    const channelLabel = t.domains.channels[activeProgram.alertChannel] || activeProgram.alertChannel;
    setNotice(
      lang === 'sw'
        ? `Arifa ${sentCount} za ustahiki (${channelLabel}) zimetumwa kwa ${activeProgram.blindRefCode}.`
        : lang === 'ar'
        ? `تم إرسال ${sentCount} تنبيهات أهلية تلقائية (${channelLabel}) للرمز ${activeProgram.blindRefCode}.`
        : `Dispatched ${sentCount} automated ${activeProgram.alertChannel} eligibility alert${
            sentCount === 1 ? '' : 's'
          } for ${activeProgram.blindRefCode}.`
    );
  };

  const totalQuota = myPrograms.reduce((acc, p) => acc + p.targetQuota, 0);
  const totalEnrolled = myPrograms.reduce((acc, p) => acc + p.enrolledCount, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 space-y-10">
      {/* Partner Portal Sign-In & Account Control Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-sm font-bold text-slate-900">{s.sessionTitle}</h2>
            <span className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded">
              {isCloudPartner ? s.sessionCloudBadge : s.sessionLocalBadge}
            </span>
          </div>
          <p className="text-xs text-slate-600">
            {isCloudPartner
              ? `${s.sessionCloudDesc} ${partnerAccountLabel || userEmail || userName}`
              : s.sessionLocalDesc}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void onPartnerGoogleSignIn()}
            className="px-3.5 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{s.switchGoogleBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => void onPartnerSignOut()}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{s.signOutPortalBtn}</span>
          </button>
        </div>
      </div>

      {/* KPI Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiPrivacyTitle}</p>
          <p className="text-2xl font-bold text-teal-800">{s.kpiPrivacyVal}</p>
          <p className="text-xs text-slate-600 mt-1">{s.kpiPrivacyDesc}</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiPublishedTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">{myPrograms.length}</p>
          <p className="text-xs text-slate-600 mt-1">{s.kpiPublishedDesc}</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiSeatsTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums" dir="ltr">
            {totalEnrolled} / {totalQuota}
          </p>
          <p className="text-xs text-slate-600 mt-1">{s.kpiSeatsDesc}</p>
        </div>
        <div className="bg-white p-5">
          <p className="text-xs text-slate-500 mb-1">{s.kpiAppsTitle}</p>
          <p className="text-2xl font-bold text-slate-900 tabular-nums">
            {incomingApplications.length}
          </p>
          <p className="text-xs text-slate-600 mt-1">{s.kpiAppsDesc}</p>
        </div>
      </div>

      {notice && (
        <div className="p-4 bg-teal-50 border border-teal-200 rounded-xl text-sm text-teal-900">
          {notice}
        </div>
      )}

      {/* Top Split: Private Org Identity + Blind Program Publisher */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Confidential Partner Identity */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-slate-900">{s.identityTitle}</h2>
              <p className="text-xs text-slate-600 mt-1">{s.identityDesc}</p>
            </div>
            <Lock className="w-5 h-5 text-teal-700 shrink-0" />
          </div>

          <form onSubmit={handleOrgSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.orgNameLabel}
              </label>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.coordNameLabel}
                </label>
                <input
                  type="text"
                  required
                  value={coordinatorName}
                  onChange={(e) => setCoordinatorName(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.coordZoneLabel}
                </label>
                <input
                  type="text"
                  required
                  value={campOfficeZone}
                  onChange={(e) => setCampOfficeZone(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.coordEmailLabel}
                </label>
                <input
                  type="email"
                  required
                  value={coordinatorEmail}
                  onChange={(e) => setCoordinatorEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.coordPhoneLabel}
                </label>
                <input
                  type="tel"
                  required
                  value={coordinatorPhone}
                  onChange={(e) => setCoordinatorPhone(e.target.value)}
                  dir="ltr"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={savingOrg}
              className="w-full px-4 py-2.5 text-sm font-semibold bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 transition-colors min-h-[42px]"
            >
              {savingOrg ? s.savingOrg : orgProfile ? s.updateOrgBtn : s.registerOrgBtn}
            </button>
          </form>

          {myPrograms.length === 0 && (
            <div className="pt-4 border-t border-slate-200 space-y-2">
              <p className="text-xs text-slate-600">{s.demoPrompt}</p>
              <button
                type="button"
                disabled={seeding}
                onClick={async () => {
                  setSeeding(true);
                  try {
                    if (!orgProfile) {
                      await onSaveOrgProfile({
                        orgName: orgName.trim(),
                        coordinatorName: coordinatorName.trim(),
                        coordinatorEmail: coordinatorEmail.trim(),
                        coordinatorPhone: coordinatorPhone.trim(),
                        campOfficeZone: campOfficeZone.trim(),
                      });
                    }
                    await onSeedSamplePrograms();
                    setNotice(
                      lang === 'sw'
                        ? 'Programu 3 za mfano za Kakuma zimepakiwa kwa kumbukumbu za siri.'
                        : lang === 'ar'
                        ? 'تم تحميل 3 برامج نموذجية لكاكوما برموز مرجعية سرية.'
                        : 'Loaded 3 sample Kakuma programs with blind reference codes.'
                    );
                  } finally {
                    setSeeding(false);
                  }
                }}
                className="w-full px-4 py-2 text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200 rounded-lg hover:bg-teal-100 transition-colors"
              >
                {seeding ? s.loadingSamples : s.loadSamplesBtn}
              </button>
            </div>
          )}
        </section>

        {/* Publish Blind Opportunity */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{s.publishTitle}</h2>
            <p className="text-xs text-slate-600 mt-1">{s.publishDesc}</p>
          </div>

          <form onSubmit={handleProgramSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.progTitleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={s.progTitlePlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.categoryLabel}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as ProgramCategory)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {PROGRAM_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t.domains.categories[c] || c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.participantsNeeded}
                </label>
                <input
                  type="number"
                  min={1}
                  max={500}
                  value={targetQuota}
                  onChange={(e) => setTargetQuota(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.minKcseGrade}
                </label>
                <select
                  value={minKcseGrade}
                  onChange={(e) => setMinKcseGrade(e.target.value as KcseGrade)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {KCSE_GRADES.map((g) => (
                    <option key={g.grade} value={g.grade}>
                      {g.grade} ({g.points})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.digitalModules}
                </label>
                <select
                  value={requiredSkillsCount}
                  onChange={(e) => setRequiredSkillsCount(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {[0, 1, 2, 3, 4].map((n) => (
                    <option key={n} value={n}>
                      {n}
                      {t.student.modulesSuffix}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.durationWeeks}
                </label>
                <input
                  type="number"
                  min={1}
                  max={104}
                  value={durationWeeks}
                  onChange={(e) => setDurationWeeks(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.targetCareerTrack}
                </label>
                <select
                  value={careerTrack}
                  onChange={(e) => setCareerTrack(e.target.value as CareerTrack | 'All Tracks')}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="All Tracks">{s.allCareerTracks}</option>
                  {CAREER_TRACKS.map((trk) => (
                    <option key={trk} value={trk}>
                      {t.domains.tracks[trk] || trk}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.alertDispatchChannel}
                </label>
                <select
                  value={alertChannel}
                  onChange={(e) => setAlertChannel(e.target.value as AlertChannel)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  <option value="Both">{t.domains.channels.Both}</option>
                  <option value="SMS">{t.domains.channels.SMS}</option>
                  <option value="Email">{t.domains.channels.Email}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.scopeLabel}
              </label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={s.scopePlaceholder}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-slate-700">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requiresRefugeeId}
                  onChange={(e) => setRequiresRefugeeId(e.target.checked)}
                  className="accent-teal-700"
                />
                <span>{s.reqRefugeeId}</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requiresTravelDoc}
                  onChange={(e) => setRequiresTravelDoc(e.target.checked)}
                  className="accent-teal-700"
                />
                <span>{s.reqTravelDoc}</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={creatingProg}
              className="px-5 py-2.5 text-sm font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors inline-flex items-center gap-2 whitespace-nowrap min-h-[42px]"
            >
              <Plus className="w-4 h-4" />
              <span>{creatingProg ? s.publishing : s.publishBtn}</span>
            </button>
          </form>
        </section>
      </div>

      {/* Blind Candidate Matcher & Batch Alert Dispatcher */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{s.matcherTitle}</h2>
            <p className="text-xs text-slate-600">{s.matcherDesc}</p>
          </div>
          {myPrograms.length > 0 && (
            <select
              value={activeProgram?.id || ''}
              onChange={(e) => setSelectedProgramId(e.target.value)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
            >
              {myPrograms.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.blindRefCode} — {p.title} ({p.enrolledCount}/{p.targetQuota})
                </option>
              ))}
            </select>
          )}
        </div>

        {!activeProgram ? (
          <p className="text-xs text-slate-500">{s.noProgramsMatcher}</p>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="text-xs text-slate-700 space-y-1">
                <p className="font-semibold text-slate-900">
                  {activeProgram.title} ({activeProgram.blindRefCode})
                </p>
                <p className="font-mono tabular-nums">
                  {s.matchedCandidates} {matchedCandidates.length} · {t.student.minKcse}{' '}
                  {activeProgram.minKcseGrade} · {t.student.seatsOpen} {activeProgram.enrolledCount}/
                  {activeProgram.targetQuota}
                </p>
              </div>
              <button
                type="button"
                disabled={matchedCandidates.length === 0}
                onClick={handleBatchAlert}
                className="px-4 py-2 text-xs font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:bg-slate-200 disabled:text-slate-500 inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <BellRing className="w-4 h-4" />
                <span>
                  {s.sendAlertsBtn} ({matchedCandidates.length})
                </span>
              </button>
            </div>

            {matchedCandidates.length === 0 ? (
              <div className="p-6 border border-slate-200 rounded-lg text-center text-xs text-slate-500">
                <Users className="w-5 h-5 mx-auto mb-2 text-slate-400" />
                {s.noMatchedStudents}
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-start text-xs">
                  <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-3 font-medium text-start">{s.colAlias}</th>
                      <th className="px-4 py-3 font-medium text-start">{s.colZone}</th>
                      <th className="px-4 py-3 font-medium text-start">{s.colKcse}</th>
                      <th className="px-4 py-3 font-medium text-start">{s.colDream}</th>
                      <th className="px-4 py-3 font-medium text-start">{s.colDocs}</th>
                      <th className="px-4 py-3 font-medium text-start">{s.colModules}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {matchedCandidates.map((cand) => (
                      <tr key={cand.uid}>
                        <td className="px-4 py-3 font-mono font-semibold text-slate-900">
                          {cand.aliasCode}
                        </td>
                        <td className="px-4 py-3">{cand.campZone}</td>
                        <td className="px-4 py-3 font-mono tabular-nums">{cand.kcseGrade}</td>
                        <td className="px-4 py-3">
                          {t.domains.tracks[cand.careerTrack] || cand.careerTrack}
                        </td>
                        <td className="px-4 py-3">
                          {cand.hasRefugeeId ? t.student.docRefugeeId : t.student.docKcseSlip}
                          {cand.hasTravelDoc ? ` · ${t.student.docTravelDoc}` : ''}
                        </td>
                        <td className="px-4 py-3 font-mono tabular-nums" dir="ltr">
                          {cand.completedModulesCount}/4
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Incoming Applicant Queue */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">{s.queueTitle}</h2>
        </div>
        {incomingApplications.length === 0 ? (
          <p className="px-6 py-6 text-xs text-slate-500">{s.noAppsYet}</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
                <tr>
                  <th className="px-5 py-3 font-medium text-start">{s.colCohortRef}</th>
                  <th className="px-5 py-3 font-medium text-start">{s.colCandidate}</th>
                  <th className="px-5 py-3 font-medium text-start">{s.colKcseSkills}</th>
                  <th className="px-5 py-3 font-medium text-start">{s.colMotivation}</th>
                  <th className="px-5 py-3 font-medium text-start">{t.student.colStatus}</th>
                  <th className="px-5 py-3 font-medium text-end">{s.colDecision}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {incomingApplications.map((app) => {
                  const isLocked = app.status === 'accepted' || app.status === 'waitlisted';
                  return (
                    <tr key={app.id} className="hover:bg-slate-50/60">
                      <td className="px-5 py-3.5 font-mono tabular-nums">{app.blindRefCode}</td>
                      <td className="px-5 py-3.5 font-mono font-semibold text-slate-900">
                        {app.studentAlias}
                      </td>
                      <td className="px-5 py-3.5 font-mono tabular-nums">
                        {app.studentKcseGrade} · {app.studentSkillsCount}/4
                      </td>
                      <td className="px-5 py-3.5 max-w-xs truncate">{app.motivationNote}</td>
                      <td className="px-5 py-3.5 font-semibold text-teal-800">
                        {t.domains.statuses[app.status] || app.status}
                      </td>
                      <td className="px-5 py-3.5 text-end space-x-2 whitespace-nowrap">
                        {isLocked ? (
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-700" />
                            <span>{s.finalized}</span>
                          </span>
                        ) : (
                          <>
                            {app.status === 'submitted' && (
                              <button
                                type="button"
                                onClick={() => onUpdateApplicationStatus(app, 'shortlisted')}
                                className="px-2.5 py-1 text-xs font-medium border border-slate-300 rounded hover:bg-slate-100"
                              >
                                {s.shortlist}
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => onUpdateApplicationStatus(app, 'accepted')}
                              className="px-2.5 py-1 text-xs font-semibold bg-teal-700 text-white rounded hover:bg-teal-800"
                            >
                              {s.acceptSeat}
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateApplicationStatus(app, 'waitlisted')}
                              className="px-2.5 py-1 text-xs font-medium text-amber-800 border border-amber-200 rounded hover:bg-amber-50"
                            >
                              {s.waitlist}
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
