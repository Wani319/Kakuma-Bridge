import React, { useEffect, useMemo, useState } from 'react';
import {
  BadgeCheck,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Languages,
  MapPin,
  MessageSquareHeart,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { getLocalizedMentors, type VerifiedMentor } from '../data/mentors';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import { CAREER_TRACKS, type CareerTrack, type StudentProfile } from '../types/domain';
import type { ActiveTab } from './Header';

interface MentorsDirectoryProps {
  profile: StudentProfile | null;
  onNavigateTab: (tab: ActiveTab) => void;
}

interface MentorSessionRequest {
  id: string;
  mentorId: string;
  mentorName: string;
  verifyCode: string;
  topic: string;
  channel: string;
  contact: string;
  message: string;
  createdAt: string;
}

const REQUESTS_STORAGE_KEY = 'kb_mentor_requests_v1';

const TRACK_ACCENTS: Record<CareerTrack, string> = {
  'Software & Digital Work': 'bg-teal-900 text-teal-50',
  'Renewable Energy & Trades': 'bg-emerald-900 text-emerald-50',
  'Healthcare & Community': 'bg-sky-900 text-sky-50',
  'Business & Entrepreneurship': 'bg-amber-900 text-amber-50',
  'Education & Languages': 'bg-indigo-900 text-indigo-50',
};

export const MentorsDirectory: React.FC<MentorsDirectoryProps> = ({
  profile,
  onNavigateTab,
}) => {
  const { lang } = useI18n();
  const t = TRANSLATIONS[lang];
  const m = t.mentorsPage;

  const mentors = useMemo(() => getLocalizedMentors(lang), [lang]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTrack, setSelectedTrack] = useState<'All' | CareerTrack>(
    profile?.careerTrack || 'All'
  );
  const [selectedZone, setSelectedZone] = useState<'all' | 'kakuma' | 'kalobeyei' | 'online'>('all');

  const [requests, setRequests] = useState<MentorSessionRequest[]>(() => {
    try {
      const raw = localStorage.getItem(REQUESTS_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as MentorSessionRequest[]) : [];
    } catch {
      return [];
    }
  });

  const [activeMentor, setActiveMentor] = useState<VerifiedMentor | null>(null);
  const [topic, setTopic] = useState(m.modalTopics[0]);
  const [channel, setChannel] = useState(m.modalChannels[0]);
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [pledgeChecked, setPledgeChecked] = useState(false);
  const [formError, setFormError] = useState('');
  const [successBanner, setSuccessBanner] = useState('');

  useEffect(() => {
    setTopic(m.modalTopics[0]);
    setChannel(m.modalChannels[0]);
  }, [lang, m.modalTopics, m.modalChannels]);

  useEffect(() => {
    if (profile) {
      const parts = [profile.fullName, profile.phone || profile.email].filter(Boolean);
      if (parts.length > 0 && !contact) {
        setContact(parts.join(' · '));
      }
    }
  }, [profile, contact]);

  useEffect(() => {
    try {
      localStorage.setItem(REQUESTS_STORAGE_KEY, JSON.stringify(requests));
    } catch {
      // Ignore storage quota errors
    }
  }, [requests]);

  const filteredMentors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mentors.filter((mentor) => {
      if (selectedTrack !== 'All' && mentor.careerTrack !== selectedTrack) {
        return false;
      }
      if (selectedZone !== 'all' && mentor.locationGroup !== selectedZone) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        mentor.name,
        mentor.role,
        mentor.organization,
        mentor.location,
        mentor.motivationQuote,
        mentor.bio,
        mentor.verifyCode,
        ...mentor.specialties,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [mentors, searchQuery, selectedTrack, selectedZone]);

  const requestedIds = useMemo(() => new Set(requests.map((r) => r.mentorId)), [requests]);

  const openRequestModal = (mentor: VerifiedMentor) => {
    setActiveMentor(mentor);
    setFormError('');
    setPledgeChecked(false);
    setTopic(m.modalTopics[0]);
    setChannel(m.modalChannels[0]);
    if (profile) {
      const defaultContact = [profile.fullName, profile.phone || profile.email]
        .filter(Boolean)
        .join(' · ');
      setContact(defaultContact);
    }
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeMentor) return;
    if (contact.trim().length < 3) {
      setFormError(m.errContact);
      return;
    }
    if (message.trim().length < 10) {
      setFormError(m.errMessage);
      return;
    }
    if (!pledgeChecked) {
      setFormError(m.errPledge);
      return;
    }

    const nextRequest: MentorSessionRequest = {
      id: `req-${Date.now()}`,
      mentorId: activeMentor.id,
      mentorName: activeMentor.name,
      verifyCode: activeMentor.verifyCode,
      topic,
      channel,
      contact: contact.trim(),
      message: message.trim(),
      createdAt: new Date().toLocaleDateString(),
    };

    setRequests((prev) => [nextRequest, ...prev]);
    setActiveMentor(null);
    setMessage('');
    setFormError('');
    setSuccessBanner(`${m.requestSentBanner} (${activeMentor.name} · ${activeMentor.verifyCode})`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-8">
      {/* Header & KPI Overview */}
      <section className="bg-white border border-slate-200 rounded-xl p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-medium text-teal-800">{m.kicker}</p>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {m.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{m.subtitle}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-slate-200">
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
              <p className="text-[11px] font-medium text-slate-500">{m.statVerifiedCount}</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {mentors.length}
              </p>
            </div>
            <div className="bg-teal-50 border border-teal-200 rounded-lg px-4 py-3">
              <p className="text-[11px] font-medium text-teal-800">{m.statFeeLabel}</p>
              <p className="text-2xl font-bold text-teal-900 tabular-nums mt-0.5" dir="ltr">
                {m.statFeeValue}
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3">
              <p className="text-[11px] font-medium text-slate-500">{m.statRequestsLabel}</p>
              <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                {requests.length}
              </p>
            </div>
          </div>
        </div>

        {/* Strict Zero-Fee Anti-Scam Guarantee Banner */}
        <div className="bg-slate-900 text-white rounded-xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <ShieldAlert className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-white">{m.antiScamTitle}</p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{m.antiScamDesc}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigateTab('safety')}
            className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-amber-300 hover:bg-amber-200 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-center"
          >
            {m.antiScamLink}
          </button>
        </div>

        {/* Search & Filter Controls */}
        <div className="pt-4 border-t border-slate-200 space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-xl">
              <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={m.searchPlaceholder}
                className="w-full rounded-lg border border-slate-300 ps-10 pe-4 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: m.locationAll },
                  { id: 'kakuma', label: m.locationKakuma },
                  { id: 'kalobeyei', label: m.locationKalobeyei },
                  { id: 'online', label: m.locationOnline },
                ] as const
              ).map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedZone(zone.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                    selectedZone === zone.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {zone.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedTrack('All')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                selectedTrack === 'All'
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              {m.trackAll}
            </button>
            {CAREER_TRACKS.map((track) => (
              <button
                key={track}
                type="button"
                onClick={() => setSelectedTrack(track)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                  selectedTrack === track
                    ? 'bg-teal-700 text-white border-teal-700'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {t.domains.tracks[track] || track}
              </button>
            ))}
          </div>
        </div>
      </section>

      {successBanner && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm font-medium text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
            <span>{successBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setSuccessBanner('')}
            className="text-emerald-700 hover:text-emerald-900 p-1"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Submitted Free Requests Log */}
      {requests.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-bold text-slate-900">{m.myRequestsTitle}</h2>
            <button
              type="button"
              onClick={() => setRequests([])}
              className="text-xs font-medium text-slate-500 hover:text-slate-800"
            >
              {m.myRequestsClear}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {requests.slice(0, 6).map((req) => (
              <div
                key={req.id}
                className="border border-slate-200 bg-slate-50 rounded-lg p-3.5 space-y-1.5 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900">{req.mentorName}</span>
                  <span className="font-mono text-[11px] text-teal-800" dir="ltr">
                    {req.verifyCode}
                  </span>
                </div>
                <p className="text-slate-700 font-medium line-clamp-1">{req.topic}</p>
                <p className="text-slate-500">
                  {req.channel} · {req.createdAt} · <strong className="text-emerald-800">KSH 0</strong>
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Verified Mentors Grid */}
      {filteredMentors.length === 0 ? (
        <section className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
          <p className="text-base font-bold text-slate-900">{m.emptyTitle}</p>
          <p className="text-sm text-slate-600">{m.emptyDesc}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedTrack('All');
              setSelectedZone('all');
            }}
            className="mt-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800"
          >
            {m.resetFilters}
          </button>
        </section>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredMentors.map((mentor) => {
            const isRequested = requestedIds.has(mentor.id);
            return (
              <article
                key={mentor.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5 hover:border-slate-300 transition-colors"
              >
                <div className="space-y-4">
                  {/* Top Identity & Verification Row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
                          TRACK_ACCENTS[mentor.careerTrack]
                        }`}
                      >
                        {mentor.initials}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h2 className="text-base font-bold text-slate-900">{mentor.name}</h2>
                          <BadgeCheck
                            className="w-4 h-4 text-teal-700 shrink-0"
                            aria-label={m.verifiedTag}
                          />
                        </div>
                        <p className="text-xs font-semibold text-slate-800">{mentor.role}</p>
                        <p className="text-xs text-slate-600">{mentor.organization}</p>
                      </div>
                    </div>

                    <div className="text-end shrink-0 space-y-1">
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-900">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{m.zeroFeeBadge}</span>
                      </span>
                      <p className="font-mono text-[11px] text-slate-500" dir="ltr">
                        {mentor.verifyCode}
                      </p>
                    </div>
                  </div>

                  {/* Track & Location Inline Metadata */}
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                    <span className="font-medium text-teal-800">
                      {t.domains.tracks[mentor.careerTrack] || mentor.careerTrack}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{mentor.location}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {mentor.yearsExperience} {m.experienceSuffix}
                    </span>
                  </div>

                  {/* Motivational Advice Quote */}
                  <blockquote className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-800 leading-relaxed italic">
                    &ldquo;{mentor.motivationQuote}&rdquo;
                  </blockquote>

                  {/* Bio & Specialties */}
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{mentor.bio}</p>

                  <div className="flex flex-wrap gap-2">
                    {mentor.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-[11px] font-medium text-slate-700"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Verification & Logistics */}
                  <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                    <div className="flex items-start gap-2">
                      <Languages className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">{m.languagesLabel}:</strong>{' '}
                        {mentor.languagesSpoken}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <CalendarClock className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">{m.availabilityLabel}:</strong>{' '}
                        {mentor.availability}
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-teal-700 mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-slate-800">{m.verificationCheckLabel}:</strong>{' '}
                        {mentor.verificationProof}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={mentor.officialPortalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-teal-800 transition-colors"
                  >
                    <span>{m.verifyPortalLink}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openRequestModal(mentor)}
                    className={`px-4 py-2.5 rounded-lg text-xs font-semibold inline-flex items-center gap-2 transition-colors min-h-[40px] ${
                      isRequested
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 hover:bg-emerald-100'
                        : 'bg-teal-700 text-white hover:bg-teal-800'
                    }`}
                  >
                    {isRequested ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    ) : (
                      <MessageSquareHeart className="w-4 h-4" />
                    )}
                    <span>{isRequested ? m.requestedBtn : m.requestBtn}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* Free Mentorship Request Modal */}
      {activeMentor && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-7 space-y-5 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold text-teal-800" dir="ltr">
                  {activeMentor.verifyCode} · KSH 0
                </p>
                <h2 className="text-lg font-bold text-slate-900">
                  {m.modalTitlePrefix} {activeMentor.name}
                </h2>
                <p className="text-xs text-slate-600">{m.modalSubtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveMentor(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label={m.modalCancel}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitRequest} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  {m.modalTopicLabel}
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {m.modalTopics.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  {m.modalChannelLabel}
                </label>
                <select
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                >
                  {m.modalChannels.map((ch) => (
                    <option key={ch} value={ch}>
                      {ch}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  {m.modalContactLabel}
                </label>
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={m.modalContactPlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-800 mb-1">
                  {m.modalMessageLabel}
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={m.modalMessagePlaceholder}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-700"
                />
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pledgeChecked}
                  onChange={(e) => setPledgeChecked(e.target.checked)}
                  className="mt-0.5 rounded border-amber-400 text-teal-700 focus:ring-teal-700"
                />
                <span className="font-medium leading-relaxed">{m.modalPledge}</span>
              </label>

              {formError && (
                <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveMentor(null)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
                >
                  {m.modalCancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors"
                >
                  {m.modalSubmit}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
