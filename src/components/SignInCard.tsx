import React, { useState } from 'react';
import { Building2, Lock, Phone, UserCheck } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import {
  CAMP_ZONES,
  KCSE_GRADES,
  type CampZone,
  type KcseGrade,
} from '../types/domain';

interface SignInCardProps {
  roleLabel: string;
  portalType?: 'student' | 'organization';
  allowNoEmail?: boolean;
  authError: string | null;
  onGoogleSignIn: () => Promise<void>;
  onPhoneOnlySignIn?: (data: {
    fullName: string;
    phone: string;
    campZone: CampZone;
    kcseGrade: KcseGrade;
  }) => Promise<void>;
  onPartnerAccessSignIn?: (data: {
    orgName: string;
    coordinatorName: string;
    coordinatorContact: string;
    campOfficeZone: CampZone;
  }) => Promise<void>;
}

export const SignInCard: React.FC<SignInCardProps> = ({
  roleLabel,
  portalType = 'student',
  allowNoEmail = true,
  authError,
  onGoogleSignIn,
  onPhoneOnlySignIn,
  onPartnerAccessSignIn,
}) => {
  const { lang } = useI18n();
  const t = TRANSLATIONS[lang];
  const s = t.signIn;

  const isOrgPortal = portalType === 'organization';
  const hasSecondaryOption = isOrgPortal
    ? Boolean(onPartnerAccessSignIn)
    : allowNoEmail && Boolean(onPhoneOnlySignIn);

  const [mode, setMode] = useState<'google' | 'secondary'>('google');

  // Student no-email state
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+2547');
  const [campZone, setCampZone] = useState<CampZone>('Kakuma 1');
  const [kcseGrade, setKcseGrade] = useState<KcseGrade>('D+');

  // Partner coordinator access state
  const [orgName, setOrgName] = useState('');
  const [coordinatorName, setCoordinatorName] = useState('');
  const [coordinatorContact, setCoordinatorContact] = useState('');
  const [campOfficeZone, setCampOfficeZone] = useState<CampZone>('Kakuma 1');

  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onPhoneOnlySignIn) return;
    if (fullName.trim().length < 2) {
      setLocalError(s.errName);
      return;
    }
    if (phone.trim().length < 8) {
      setLocalError(s.errPhone);
      return;
    }
    setLocalError(null);
    setSubmitting(true);
    try {
      await onPhoneOnlySignIn({
        fullName: fullName.trim(),
        phone: phone.trim(),
        campZone,
        kcseGrade,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!onPartnerAccessSignIn) return;
    if (orgName.trim().length < 2) {
      setLocalError(s.errOrgName);
      return;
    }
    if (coordinatorName.trim().length < 2) {
      setLocalError(s.errCoordName);
      return;
    }
    if (coordinatorContact.trim().length < 5) {
      setLocalError(s.errCoordContact);
      return;
    }
    setLocalError(null);
    setSubmitting(true);
    try {
      await onPartnerAccessSignIn({
        orgName: orgName.trim(),
        coordinatorName: coordinatorName.trim(),
        coordinatorContact: coordinatorContact.trim(),
        campOfficeZone,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-12">
      <div className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-full bg-teal-50 border border-teal-200 flex items-center justify-center mx-auto">
            {mode === 'google' ? (
              <Lock className="w-5 h-5 text-teal-700" />
            ) : isOrgPortal ? (
              <Building2 className="w-5 h-5 text-teal-700" />
            ) : (
              <Phone className="w-5 h-5 text-teal-700" />
            )}
          </div>
          <h2 className="text-xl font-bold text-slate-900">
            {s.titlePrefix} {roleLabel}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            {isOrgPortal
              ? hasSecondaryOption
                ? s.subtitleOrgBoth
                : s.subtitleOrg
              : allowNoEmail
              ? s.subtitleBoth
              : s.subtitleOrg}
          </p>
        </div>

        {hasSecondaryOption && (
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setMode('google');
                setLocalError(null);
              }}
              className={`flex-1 py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'google' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {isOrgPortal ? s.tabOrgGoogle : s.tabGoogle}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('secondary');
                setLocalError(null);
              }}
              className={`flex-1 py-2 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                mode === 'secondary' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
              }`}
            >
              {isOrgPortal ? s.tabOrgAccess : s.tabNoEmail}
            </button>
          </div>
        )}

        {(authError || localError) && (
          <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">
            {localError || authError}
          </p>
        )}

        {mode === 'google' || !hasSecondaryOption ? (
          <div className="space-y-3 text-center">
            <button
              type="button"
              onClick={() => void onGoogleSignIn()}
              className="w-full px-6 py-3 text-sm font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap"
            >
              {s.btnGoogle}
            </button>
            {hasSecondaryOption && (
              <p className="text-xs text-slate-500">
                {isOrgPortal ? s.orgNoGmailHint : s.noGmailHint}
              </p>
            )}
          </div>
        ) : isOrgPortal ? (
          <form onSubmit={handlePartnerSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.orgNameLabel}
              </label>
              <input
                type="text"
                required
                value={orgName}
                onChange={(e) => setOrgName(e.target.value)}
                placeholder={s.orgNamePlaceholder}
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
                  placeholder={s.coordNamePlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.coordZoneLabel}
                </label>
                <select
                  value={campOfficeZone}
                  onChange={(e) => setCampOfficeZone(e.target.value as CampZone)}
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

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.coordContactLabel}
              </label>
              <input
                type="text"
                required
                value={coordinatorContact}
                onChange={(e) => setCoordinatorContact(e.target.value)}
                placeholder={s.coordContactPlaceholder}
                dir="ltr"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full px-6 py-3 text-sm font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <Building2 className="w-4 h-4" />
              <span>{submitting ? s.creatingOrgSession : s.btnOrgContinue}</span>
            </button>
            <p className="text-[11px] text-slate-500 text-center">{s.orgLocalNote}</p>
          </form>
        ) : (
          <form onSubmit={handlePhoneSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.fullNameLabel}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={s.fullNamePlaceholder}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  {s.phoneLabel}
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
                  {s.campSectionLabel}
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

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                {s.kcseGradeLabel}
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

            <button
              type="submit"
              disabled={submitting}
              className="w-full px-6 py-3 text-sm font-semibold bg-teal-700 text-white rounded-lg hover:bg-teal-800 disabled:opacity-50 transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
            >
              <UserCheck className="w-4 h-4" />
              <span>{submitting ? s.creatingSession : s.btnContinueNoEmail}</span>
            </button>
            <p className="text-[11px] text-slate-500 text-center">{s.noEmailNote}</p>
          </form>
        )}
      </div>
    </div>
  );
};
