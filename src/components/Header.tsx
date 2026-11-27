import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';

export type ActiveTab =
  | 'overview'
  | 'about'
  | 'accredited'
  | 'mentors'
  | 'student'
  | 'skills'
  | 'safety'
  | 'organization';

interface HeaderProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  isSignedIn: boolean;
  onPrimaryAction: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  isSignedIn,
  onPrimaryAction,
}) => {
  const { lang } = useI18n();
  const t = TRANSLATIONS[lang];
  const [logoFailed, setLogoFailed] = useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'about', label: t.nav.about },
    { id: 'accredited', label: t.nav.opportunities },
    { id: 'mentors', label: t.nav.mentors },
    { id: 'student', label: t.nav.pathways },
    { id: 'skills', label: t.nav.digitalSkills },
    { id: 'safety', label: t.nav.safetyGuide },
    { id: 'organization', label: t.nav.partnerPortal },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onSelectTab('overview')}
          aria-label={t.brand}
          className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded"
        >
          {!logoFailed ? (
            <span className="h-14 w-28 overflow-hidden flex items-center justify-center">
              <img
                src="/assets/aistudio/Kakuma_b4b7f9bb.png"
                alt={t.brand}
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="w-[106px] h-[106px] max-w-none object-contain mix-blend-multiply"
              />
            </span>
          ) : (
            <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap hover:text-teal-700 transition-colors">
              {t.brand}
            </span>
          )}
        </button>

        <nav className="hidden md:flex items-center gap-3.5 lg:gap-5 text-xs lg:text-sm font-medium text-slate-600">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                  isActive
                    ? 'text-slate-900 border-teal-700'
                    : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 text-xs font-semibold text-white bg-teal-700 rounded-lg hover:bg-teal-800 transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          >
            {isSignedIn ? t.nav.signOut : t.nav.signIn}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row keeping aggregate height within budget */}
      <nav className="md:hidden border-t border-slate-100 px-4 py-1.5 flex items-center justify-between gap-2 overflow-x-auto text-xs font-medium text-slate-600">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`px-2 py-1.5 whitespace-nowrap shrink-0 rounded ${
                isActive ? 'text-teal-800 bg-teal-50 font-semibold' : 'text-slate-600'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
