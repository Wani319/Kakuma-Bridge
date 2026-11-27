import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { Globe } from 'lucide-react';
import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { AboutPage } from './components/AboutPage';
import { AccreditedOpportunities } from './components/AccreditedOpportunities';
import { DigitalSafetyAcademy } from './components/DigitalSafetyAcademy';
import { DigitalSkillsHub } from './components/DigitalSkillsHub';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header, type ActiveTab } from './components/Header';
import { LandingSection } from './components/LandingSection';
import { MentorsDirectory } from './components/MentorsDirectory';
import { OrganizationWorkspace } from './components/OrganizationWorkspace';
import { SignInCard } from './components/SignInCard';
import { StudentWorkspace } from './components/StudentWorkspace';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  signInWithGoogle,
  signInWithoutEmail,
  signOutUser,
} from './firebase';
import { I18nProvider, useI18n, type Language } from './i18n/I18nContext';
import { TRANSLATIONS } from './i18n/translations';
import {
  gradeToPoints,
  type AlertChannel,
  type ApplicationStatus,
  type BlindProgram,
  type CampZone,
  type CareerTrack,
  type EligibilityAlert,
  type KcseGrade,
  type OrganizationPrivate,
  type ProgramApplication,
  type ProgramCategory,
  type StudentProfile,
  type StudentReadiness,
} from './types/domain';
import {
  buildAlertPayloads,
  evaluateStudentEligibility,
  maskContact,
} from './utils/matching';

function generateAliasCode(uid: string): string {
  const clean = uid.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 4) || '1042';
  return `Grad #K-${clean}`;
}

function generateBlindRef(): string {
  const num = Math.floor(100 + Math.random() * 899);
  return `#KB-${num}`;
}

const SMS_SESSION_STORAGE_KEY = 'kakuma_bridge_sms_student_v1';
const PARTNER_SESSION_STORAGE_KEY = 'kakuma_bridge_local_partner_v1';
const PARTNER_PROGRAMS_STORAGE_KEY = 'kakuma_bridge_local_programs_v1';

function loadStoredSmsProfile(): StudentProfile | null {
  try {
    const raw = window.localStorage.getItem(SMS_SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StudentProfile) : null;
  } catch {
    return null;
  }
}

function loadStoredLocalPartner(): OrganizationPrivate | null {
  try {
    const raw = window.localStorage.getItem(PARTNER_SESSION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as OrganizationPrivate) : null;
  } catch {
    return null;
  }
}

function loadStoredLocalPrograms(): BlindProgram[] {
  try {
    const raw = window.localStorage.getItem(PARTNER_PROGRAMS_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as BlindProgram[]) : [];
  } catch {
    return [];
  }
}

function MainApp() {
  const { lang, setLang } = useI18n();
  const t = TRANSLATIONS[lang];

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [authError, setAuthError] = useState<string | null>(null);
  const [smsOnlyStudent, setSmsOnlyStudent] = useState<StudentProfile | null>(() =>
    loadStoredSmsProfile()
  );
  const [localPartnerOrg, setLocalPartnerOrg] = useState<OrganizationPrivate | null>(() =>
    loadStoredLocalPartner()
  );
  const [localPartnerPrograms, setLocalPartnerPrograms] = useState<BlindProgram[]>(() =>
    loadStoredLocalPrograms()
  );

  const [studentProfile, setStudentProfile] = useState<StudentProfile | null>(null);
  const [orgProfile, setOrgProfile] = useState<OrganizationPrivate | null>(null);
  const [openPrograms, setOpenPrograms] = useState<BlindProgram[]>([]);
  const [myOrgPrograms, setMyOrgPrograms] = useState<BlindProgram[]>([]);
  const [studentApplications, setStudentApplications] = useState<ProgramApplication[]>([]);
  const [orgApplications, setOrgApplications] = useState<ProgramApplication[]>([]);
  const [alerts, setAlerts] = useState<EligibilityAlert[]>([]);
  const [allReadiness, setAllReadiness] = useState<StudentReadiness[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    if (!authReady || !user) {
      setStudentProfile(null);
      setOrgProfile(null);
      setOpenPrograms([]);
      setMyOrgPrograms([]);
      setStudentApplications([]);
      setOrgApplications([]);
      setAlerts([]);
      setAllReadiness([]);
      return;
    }

    const uid = user.uid;

    const unsubStudent = onSnapshot(
      doc(db, 'students', uid),
      (snap) => {
        setStudentProfile(snap.exists() ? (snap.data() as StudentProfile) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, `students/${uid}`)
    );

    const unsubOrg = onSnapshot(
      doc(db, 'organizations', uid),
      (snap) => {
        setOrgProfile(snap.exists() ? (snap.data() as OrganizationPrivate) : null);
      },
      (err) => handleFirestoreError(err, OperationType.GET, `organizations/${uid}`)
    );

    const unsubOpenPrograms = onSnapshot(
      query(collection(db, 'programs'), where('status', '==', 'open')),
      (snap) => {
        setOpenPrograms(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BlindProgram, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'programs')
    );

    const unsubMyPrograms = onSnapshot(
      query(collection(db, 'programs'), where('ownerId', '==', uid)),
      (snap) => {
        setMyOrgPrograms(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<BlindProgram, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'programs')
    );

    const unsubStudentApps = onSnapshot(
      query(collection(db, 'applications'), where('studentId', '==', uid)),
      (snap) => {
        setStudentApplications(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProgramApplication, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'applications')
    );

    const unsubOrgApps = onSnapshot(
      query(collection(db, 'applications'), where('programOwnerId', '==', uid)),
      (snap) => {
        setOrgApplications(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProgramApplication, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'applications')
    );

    const unsubAlerts = onSnapshot(
      query(collection(db, 'alerts'), where('studentId', '==', uid)),
      (snap) => {
        setAlerts(
          snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EligibilityAlert, 'id'>) }))
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'alerts')
    );

    const unsubReadiness = onSnapshot(
      collection(db, 'student_readiness'),
      (snap) => {
        setAllReadiness(snap.docs.map((d) => d.data() as StudentReadiness));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'student_readiness')
    );

    return () => {
      unsubStudent();
      unsubOrg();
      unsubOpenPrograms();
      unsubMyPrograms();
      unsubStudentApps();
      unsubOrgApps();
      unsubAlerts();
      unsubReadiness();
    };
  }, [authReady, user]);

  const handleSignIn = async (targetTab?: ActiveTab) => {
    setAuthError(null);
    try {
      await signInWithGoogle();
      setSmsOnlyStudent(null);
      window.localStorage.removeItem(SMS_SESSION_STORAGE_KEY);
      if (targetTab === 'organization') {
        setLocalPartnerOrg(null);
        window.localStorage.removeItem(PARTNER_SESSION_STORAGE_KEY);
      }
      if (targetTab) setActiveTab(targetTab);
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to complete sign-in. Please allow popups and try again.'
      );
    }
  };

  const handlePhoneOnlySignIn = async (data: {
    fullName: string;
    phone: string;
    campZone: CampZone;
    kcseGrade: KcseGrade;
  }) => {
    setAuthError(null);
    const kcsePoints = gradeToPoints(data.kcseGrade);

    try {
      const anonUser = await signInWithoutEmail();
      const uid = anonUser.uid;
      const aliasCode = generateAliasCode(uid);
      await setDoc(doc(db, 'students', uid), {
        uid,
        aliasCode,
        fullName: data.fullName.slice(0, 100),
        email: '',
        phone: data.phone.slice(0, 24),
        campZone: data.campZone,
        kcseGrade: data.kcseGrade,
        kcsePoints,
        careerTrack: 'Renewable Energy & Trades',
        hasRefugeeId: true,
        hasKcseSlip: true,
        hasTravelDoc: false,
        alertPreference: 'SMS',
        completedModules: [],
        safetyQuizPassed: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      await setDoc(doc(db, 'student_readiness', uid), {
        uid,
        aliasCode,
        campZone: data.campZone,
        kcseGrade: data.kcseGrade,
        kcsePoints,
        careerTrack: 'Renewable Energy & Trades',
        hasRefugeeId: true,
        hasKcseSlip: true,
        hasTravelDoc: false,
        completedModulesCount: 0,
        alertPreference: 'SMS',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setActiveTab('student');
    } catch (err) {
      const msg = err instanceof Error ? err.message : '';
      if (
        msg.includes('operation-not-allowed') ||
        msg.includes('admin-restricted-operation') ||
        msg.includes('auth/')
      ) {
        const localUid = `sms_${Date.now()}`;
        const localProfile: StudentProfile = {
          uid: localUid,
          aliasCode: generateAliasCode(localUid),
          fullName: data.fullName.slice(0, 100),
          email: '',
          phone: data.phone.slice(0, 24),
          campZone: data.campZone,
          kcseGrade: data.kcseGrade,
          kcsePoints,
          careerTrack: 'Renewable Energy & Trades',
          hasRefugeeId: true,
          hasKcseSlip: true,
          hasTravelDoc: false,
          alertPreference: 'SMS',
          completedModules: [],
          safetyQuizPassed: false,
        };
        setSmsOnlyStudent(localProfile);
        window.localStorage.setItem(SMS_SESSION_STORAGE_KEY, JSON.stringify(localProfile));
        setActiveTab('student');
      } else {
        setAuthError(msg || 'Could not start no-email session.');
      }
    }
  };

  const handlePartnerAccessSignIn = async (data: {
    orgName: string;
    coordinatorName: string;
    coordinatorContact: string;
    campOfficeZone: CampZone;
  }) => {
    setAuthError(null);
    const isEmail = data.coordinatorContact.includes('@');
    const localUid = `partner_${Date.now()}`;
    const partnerProfile: OrganizationPrivate = {
      uid: localUid,
      orgName: data.orgName.slice(0, 120),
      coordinatorName: data.coordinatorName.slice(0, 100),
      coordinatorEmail: isEmail ? data.coordinatorContact.slice(0, 160) : '',
      coordinatorPhone: !isEmail ? data.coordinatorContact.slice(0, 24) : '+254720000199',
      campOfficeZone: data.campOfficeZone,
    };
    setLocalPartnerOrg(partnerProfile);
    window.localStorage.setItem(PARTNER_SESSION_STORAGE_KEY, JSON.stringify(partnerProfile));
    setActiveTab('organization');
  };

  const handlePartnerSignOut = async () => {
    setAuthError(null);
    if (user) {
      await signOutUser();
    }
    setLocalPartnerOrg(null);
    window.localStorage.removeItem(PARTNER_SESSION_STORAGE_KEY);
    setActiveTab('organization');
  };

  const activeStudentSession = Boolean(user) || Boolean(smsOnlyStudent);
  const activePartnerSession = Boolean(user && !user.isAnonymous) || Boolean(localPartnerOrg);
  const anySessionActive = activeStudentSession || activePartnerSession;
  const effectiveStudentProfile = user ? studentProfile : smsOnlyStudent;
  const effectiveOrgProfile = user && !user.isAnonymous ? orgProfile : localPartnerOrg;
  const effectiveMyOrgPrograms = user && !user.isAnonymous ? myOrgPrograms : localPartnerPrograms;
  const combinedOpenPrograms = [
    ...openPrograms,
    ...localPartnerPrograms.filter(
      (lp) => lp.status === 'open' && !openPrograms.some((op) => op.id === lp.id)
    ),
  ];

  const handlePrimaryHeaderAction = async () => {
    if (anySessionActive) {
      if (user) {
        await signOutUser();
      }
      setSmsOnlyStudent(null);
      window.localStorage.removeItem(SMS_SESSION_STORAGE_KEY);
      setLocalPartnerOrg(null);
      window.localStorage.removeItem(PARTNER_SESSION_STORAGE_KEY);
      setActiveTab('overview');
    } else {
      setActiveTab('student');
    }
  };

  const handleSaveStudentProfile = async (data: {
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
  }) => {
    if (!user && smsOnlyStudent) {
      const updatedLocal: StudentProfile = {
        ...smsOnlyStudent,
        fullName: data.fullName.slice(0, 100),
        email: data.email.slice(0, 160),
        phone: data.phone.slice(0, 24),
        campZone: data.campZone,
        kcseGrade: data.kcseGrade,
        kcsePoints: gradeToPoints(data.kcseGrade),
        careerTrack: data.careerTrack,
        hasRefugeeId: data.hasRefugeeId,
        hasKcseSlip: data.hasKcseSlip,
        hasTravelDoc: data.hasTravelDoc,
        alertPreference: data.alertPreference,
      };
      setSmsOnlyStudent(updatedLocal);
      window.localStorage.setItem(SMS_SESSION_STORAGE_KEY, JSON.stringify(updatedLocal));
      return;
    }

    if (!user) return;
    const uid = user.uid;
    const kcsePoints = gradeToPoints(data.kcseGrade);
    const aliasCode = studentProfile?.aliasCode || generateAliasCode(uid);
    const completedModules = studentProfile?.completedModules || [];
    const safetyQuizPassed = studentProfile?.safetyQuizPassed ?? false;

    const studentPath = `students/${uid}`;
    const readinessPath = `student_readiness/${uid}`;

    try {
      if (studentProfile) {
        await updateDoc(doc(db, 'students', uid), {
          fullName: data.fullName.slice(0, 100),
          email: data.email.slice(0, 160),
          phone: data.phone.slice(0, 24),
          campZone: data.campZone,
          kcseGrade: data.kcseGrade,
          kcsePoints,
          careerTrack: data.careerTrack,
          hasRefugeeId: data.hasRefugeeId,
          hasKcseSlip: data.hasKcseSlip,
          hasTravelDoc: data.hasTravelDoc,
          alertPreference: data.alertPreference,
          completedModules,
          safetyQuizPassed,
          updatedAt: serverTimestamp(),
        });
        await updateDoc(doc(db, 'student_readiness', uid), {
          campZone: data.campZone,
          kcseGrade: data.kcseGrade,
          kcsePoints,
          careerTrack: data.careerTrack,
          hasRefugeeId: data.hasRefugeeId,
          hasKcseSlip: data.hasKcseSlip,
          hasTravelDoc: data.hasTravelDoc,
          completedModulesCount: completedModules.length,
          alertPreference: data.alertPreference,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'students', uid), {
          uid,
          aliasCode,
          fullName: data.fullName.slice(0, 100),
          email: data.email.slice(0, 160),
          phone: data.phone.slice(0, 24),
          campZone: data.campZone,
          kcseGrade: data.kcseGrade,
          kcsePoints,
          careerTrack: data.careerTrack,
          hasRefugeeId: data.hasRefugeeId,
          hasKcseSlip: data.hasKcseSlip,
          hasTravelDoc: data.hasTravelDoc,
          alertPreference: data.alertPreference,
          completedModules,
          safetyQuizPassed,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await setDoc(doc(db, 'student_readiness', uid), {
          uid,
          aliasCode,
          campZone: data.campZone,
          kcseGrade: data.kcseGrade,
          kcsePoints,
          careerTrack: data.careerTrack,
          hasRefugeeId: data.hasRefugeeId,
          hasKcseSlip: data.hasKcseSlip,
          hasTravelDoc: data.hasTravelDoc,
          completedModulesCount: completedModules.length,
          alertPreference: data.alertPreference,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `${studentPath} | ${readinessPath}`);
    }
  };

  const handleRefreshStudentAlerts = async (): Promise<number> => {
    if (!user || !studentProfile) return 0;
    let createdCount = 0;

    for (const prog of openPrograms) {
      const alertId = `alert_${prog.id}_${user.uid}`;
      const alreadyExists = alerts.some((a) => a.id === alertId || a.programId === prog.id);
      if (alreadyExists) continue;

      const evaluation = evaluateStudentEligibility(
        {
          kcseGrade: studentProfile.kcseGrade,
          kcsePoints: studentProfile.kcsePoints,
          careerTrack: studentProfile.careerTrack,
          hasRefugeeId: studentProfile.hasRefugeeId,
          hasTravelDoc: studentProfile.hasTravelDoc,
          completedModulesCount: studentProfile.completedModules.length,
        },
        prog,
        lang
      );

      if (!evaluation.eligible) continue;

      const payloads = buildAlertPayloads(prog, evaluation.matchedReasons);
      const recipientMasked = maskContact(
        studentProfile.phone,
        studentProfile.email,
        studentProfile.alertPreference
      );

      try {
        await setDoc(doc(db, 'alerts', alertId), {
          studentId: user.uid,
          programId: prog.id,
          programOwnerId: prog.ownerId,
          blindRefCode: prog.blindRefCode,
          programTitle: prog.title.slice(0, 120),
          channel: studentProfile.alertPreference,
          recipientMasked: recipientMasked.slice(0, 120),
          smsBody: payloads.smsBody,
          emailSubject: payloads.emailSubject,
          emailBody: payloads.emailBody,
          matchReason: payloads.matchReason,
          status: 'sent',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        createdCount += 1;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `alerts/${alertId}`);
      }
    }

    return createdCount;
  };

  const handleApplyProgram = async (program: BlindProgram, motivationNote: string) => {
    if (!user || !studentProfile) return;
    const appId = `app_${program.id}_${user.uid}`;

    try {
      await setDoc(doc(db, 'applications', appId), {
        studentId: user.uid,
        studentAlias: studentProfile.aliasCode,
        studentKcseGrade: studentProfile.kcseGrade,
        studentKcsePoints: studentProfile.kcsePoints,
        studentCareerTrack: studentProfile.careerTrack,
        studentSkillsCount: studentProfile.completedModules.length,
        hasRefugeeId: studentProfile.hasRefugeeId,
        hasTravelDoc: studentProfile.hasTravelDoc,
        programId: program.id,
        programOwnerId: program.ownerId,
        programTitle: program.title.slice(0, 120),
        blindRefCode: program.blindRefCode,
        motivationNote: motivationNote.slice(0, 400),
        contactChannel: studentProfile.alertPreference,
        status: 'submitted',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      const matchingAlert = alerts.find((a) => a.programId === program.id);
      if (matchingAlert && matchingAlert.status !== 'applied') {
        await updateDoc(doc(db, 'alerts', matchingAlert.id), {
          status: 'applied',
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `applications/${appId}`);
    }
  };

  const handleMarkAlertRead = async (alertId: string) => {
    try {
      await updateDoc(doc(db, 'alerts', alertId), {
        status: 'read',
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `alerts/${alertId}`);
    }
  };

  const handleCompleteSkillModule = async (moduleId: string) => {
    if (!user && smsOnlyStudent) {
      const updatedModules = smsOnlyStudent.completedModules.includes(moduleId)
        ? smsOnlyStudent.completedModules
        : [...smsOnlyStudent.completedModules, moduleId].slice(0, 10);
      const nextLocal = { ...smsOnlyStudent, completedModules: updatedModules };
      setSmsOnlyStudent(nextLocal);
      window.localStorage.setItem(SMS_SESSION_STORAGE_KEY, JSON.stringify(nextLocal));
      return;
    }

    if (!user) return;
    const uid = user.uid;

    if (!studentProfile) {
      const aliasCode = generateAliasCode(uid);
      const fullName = (user.displayName || 'Kakuma Graduate').slice(0, 100);
      const email = (user.email || '').slice(0, 160);
      try {
        await setDoc(doc(db, 'students', uid), {
          uid,
          aliasCode,
          fullName,
          email,
          phone: '+254712000412',
          campZone: 'Kakuma 1',
          kcseGrade: 'D+',
          kcsePoints: 4,
          careerTrack: 'Software & Digital Work',
          hasRefugeeId: true,
          hasKcseSlip: true,
          hasTravelDoc: false,
          alertPreference: email ? 'Both' : 'SMS',
          completedModules: [moduleId],
          safetyQuizPassed: false,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        await setDoc(doc(db, 'student_readiness', uid), {
          uid,
          aliasCode,
          campZone: 'Kakuma 1',
          kcseGrade: 'D+',
          kcsePoints: 4,
          careerTrack: 'Software & Digital Work',
          hasRefugeeId: true,
          hasKcseSlip: true,
          hasTravelDoc: false,
          completedModulesCount: 1,
          alertPreference: email ? 'Both' : 'SMS',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `students/${uid}`);
      }
      return;
    }

    const updatedModules = studentProfile.completedModules.includes(moduleId)
      ? studentProfile.completedModules
      : [...studentProfile.completedModules, moduleId].slice(0, 10);

    try {
      await updateDoc(doc(db, 'students', uid), {
        completedModules: updatedModules,
        updatedAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'student_readiness', uid), {
        completedModulesCount: updatedModules.length,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `students/${uid}`);
    }
  };

  const handlePassSafetyQuiz = async () => {
    if (!user && smsOnlyStudent) {
      const nextLocal = { ...smsOnlyStudent, safetyQuizPassed: true };
      setSmsOnlyStudent(nextLocal);
      window.localStorage.setItem(SMS_SESSION_STORAGE_KEY, JSON.stringify(nextLocal));
      return;
    }
    if (!user || !studentProfile) return;
    try {
      await updateDoc(doc(db, 'students', user.uid), {
        safetyQuizPassed: true,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `students/${user.uid}`);
    }
  };

  const handleSaveOrgProfile = async (data: {
    orgName: string;
    coordinatorName: string;
    coordinatorEmail: string;
    coordinatorPhone: string;
    campOfficeZone: string;
  }) => {
    if ((!user || user.isAnonymous) && localPartnerOrg) {
      const updatedPartner: OrganizationPrivate = {
        ...localPartnerOrg,
        orgName: data.orgName.slice(0, 120),
        coordinatorName: data.coordinatorName.slice(0, 100),
        coordinatorEmail: data.coordinatorEmail.slice(0, 160),
        coordinatorPhone: data.coordinatorPhone.slice(0, 24),
        campOfficeZone: data.campOfficeZone.slice(0, 80),
      };
      setLocalPartnerOrg(updatedPartner);
      window.localStorage.setItem(PARTNER_SESSION_STORAGE_KEY, JSON.stringify(updatedPartner));
      return;
    }

    if (!user || user.isAnonymous) return;
    const uid = user.uid;
    try {
      if (orgProfile) {
        await updateDoc(doc(db, 'organizations', uid), {
          orgName: data.orgName.slice(0, 120),
          coordinatorName: data.coordinatorName.slice(0, 100),
          coordinatorEmail: data.coordinatorEmail.slice(0, 160),
          coordinatorPhone: data.coordinatorPhone.slice(0, 24),
          campOfficeZone: data.campOfficeZone.slice(0, 80),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'organizations', uid), {
          uid,
          orgName: data.orgName.slice(0, 120),
          coordinatorName: data.coordinatorName.slice(0, 100),
          coordinatorEmail: data.coordinatorEmail.slice(0, 160),
          coordinatorPhone: data.coordinatorPhone.slice(0, 24),
          campOfficeZone: data.campOfficeZone.slice(0, 80),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `organizations/${uid}`);
    }
  };

  const handleCreateProgram = async (data: {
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
  }) => {
    const progId = `prog_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

    if ((!user || user.isAnonymous) && localPartnerOrg) {
      const localProg: BlindProgram = {
        id: progId,
        ownerId: localPartnerOrg.uid,
        blindRefCode: generateBlindRef(),
        title: data.title.slice(0, 120),
        category: data.category,
        description: data.description.slice(0, 600),
        careerTrack: data.careerTrack,
        targetQuota: Math.max(1, Math.min(500, data.targetQuota)),
        enrolledCount: 0,
        minKcseGrade: data.minKcseGrade,
        minKcsePoints: gradeToPoints(data.minKcseGrade),
        requiresRefugeeId: data.requiresRefugeeId,
        requiresTravelDoc: data.requiresTravelDoc,
        requiredSkillsCount: Math.max(0, Math.min(10, data.requiredSkillsCount)),
        durationWeeks: Math.max(1, Math.min(104, data.durationWeeks)),
        alertChannel: data.alertChannel,
        status: 'open',
      };
      setLocalPartnerPrograms((prev) => {
        const next = [localProg, ...prev];
        window.localStorage.setItem(PARTNER_PROGRAMS_STORAGE_KEY, JSON.stringify(next));
        return next;
      });
      return;
    }

    if (!user || user.isAnonymous) return;
    try {
      await setDoc(doc(db, 'programs', progId), {
        ownerId: user.uid,
        blindRefCode: generateBlindRef(),
        title: data.title.slice(0, 120),
        category: data.category,
        description: data.description.slice(0, 600),
        careerTrack: data.careerTrack,
        targetQuota: Math.max(1, Math.min(500, data.targetQuota)),
        enrolledCount: 0,
        minKcseGrade: data.minKcseGrade,
        minKcsePoints: gradeToPoints(data.minKcseGrade),
        requiresRefugeeId: data.requiresRefugeeId,
        requiresTravelDoc: data.requiresTravelDoc,
        requiredSkillsCount: Math.max(0, Math.min(10, data.requiredSkillsCount)),
        durationWeeks: Math.max(1, Math.min(104, data.durationWeeks)),
        alertChannel: data.alertChannel,
        status: 'open',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `programs/${progId}`);
    }
  };

  const handleSeedSamplePrograms = async () => {
    if (!activePartnerSession) return;
    const samples: Omit<Parameters<typeof handleCreateProgram>[0], never>[] = [
      {
        title: 'Solar PV & Microgrid Technician Bridging',
        category: 'Bridging Course',
        description:
          'Hands-on 12-week camp cohort training graduates to install, test, and maintain solar home and community microgrid systems without leaving Kakuma.',
        careerTrack: 'Renewable Energy & Trades',
        targetQuota: 25,
        minKcseGrade: 'D',
        requiresRefugeeId: true,
        requiresTravelDoc: false,
        requiredSkillsCount: 0,
        durationWeeks: 12,
        alertChannel: 'Both',
      },
      {
        title: 'Community Health & Digital Records Apprenticeship',
        category: 'Digital Apprenticeship',
        description:
          'Trains C- and above graduates in clinic data entry, patient intake spreadsheets, and community outreach workflows across Kakuma and Kalobeyei.',
        careerTrack: 'Healthcare & Community',
        targetQuota: 18,
        minKcseGrade: 'C-',
        requiresRefugeeId: true,
        requiresTravelDoc: false,
        requiredSkillsCount: 1,
        durationWeeks: 16,
        alertChannel: 'Both',
      },
      {
        title: 'East Africa STEM University Scholarship Track',
        category: 'Scholarship Track',
        description:
          'Structured application readiness, academic writing, and interview prep for high-performing Form Four graduates holding valid travel documents.',
        careerTrack: 'Software & Digital Work',
        targetQuota: 10,
        minKcseGrade: 'B-',
        requiresRefugeeId: true,
        requiresTravelDoc: true,
        requiredSkillsCount: 2,
        durationWeeks: 20,
        alertChannel: 'Email',
      },
    ];

    for (const s of samples) {
      await handleCreateProgram(s);
    }
  };

  const handleDispatchBatchAlerts = async (
    program: BlindProgram,
    candidates: StudentReadiness[]
  ): Promise<number> => {
    if (!user || user.isAnonymous) return 0;
    let count = 0;

    for (const cand of candidates) {
      const alertId = `alert_${program.id}_${cand.uid}`;
      const evaluation = evaluateStudentEligibility(cand, program, lang);
      if (!evaluation.eligible) continue;

      const payloads = buildAlertPayloads(program, evaluation.matchedReasons);
      try {
        await setDoc(doc(db, 'alerts', alertId), {
          studentId: cand.uid,
          programId: program.id,
          programOwnerId: user.uid,
          blindRefCode: program.blindRefCode,
          programTitle: program.title.slice(0, 120),
          channel: program.alertChannel,
          recipientMasked: `${cand.aliasCode} (${cand.alertPreference})`,
          smsBody: payloads.smsBody,
          emailSubject: payloads.emailSubject,
          emailBody: payloads.emailBody,
          matchReason: payloads.matchReason,
          status: 'sent',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        count += 1;
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `alerts/${alertId}`);
      }
    }

    return count;
  };

  const handleUpdateApplicationStatus = async (
    application: ProgramApplication,
    nextStatus: ApplicationStatus
  ) => {
    try {
      await updateDoc(doc(db, 'applications', application.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });

      if (nextStatus === 'accepted') {
        const prog = myOrgPrograms.find((p) => p.id === application.programId);
        if (prog && prog.enrolledCount < prog.targetQuota) {
          const nextEnrolled = prog.enrolledCount + 1;
          await updateDoc(doc(db, 'programs', prog.id), {
            enrolledCount: nextEnrolled,
            status: nextEnrolled >= prog.targetQuota ? 'filled' : 'open',
            updatedAt: serverTimestamp(),
          });
        }
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `applications/${application.id}`);
    }
  };

  const languageOptions: { code: Language; label: string }[] = [
    { code: 'en', label: t.langBar.english },
    { code: 'sw', label: t.langBar.kiswahili },
    { code: 'ar', label: t.langBar.arabic },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        isSignedIn={anySessionActive}
        onPrimaryAction={handlePrimaryHeaderAction}
      />

      {/* Responsive 3-Language Switcher Utility Strip (outside sticky Header to preserve Top Bar Contract) */}
      <div className="bg-slate-100/90 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="inline-flex items-center gap-1.5 text-slate-600 font-medium">
            <Globe className="w-3.5 h-3.5 text-teal-700" />
            <span>{t.langBar.label}</span>
          </div>
          <div
            role="group"
            aria-label={t.langBar.label}
            className="flex flex-wrap items-center gap-1 p-0.5 bg-slate-200/80 rounded-lg"
          >
            {languageOptions.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setLang(opt.code)}
                aria-pressed={lang === opt.code}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                  lang === opt.code
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Contextual Workspace Switcher Toolbar */}
      {anySessionActive && activeTab !== 'overview' && (
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="text-slate-600">
              {t.toolbar.signedInAs}{' '}
              <span className="font-semibold text-slate-900">
                {user?.email ||
                  (localPartnerOrg
                    ? `${localPartnerOrg.coordinatorName} (${localPartnerOrg.orgName})`
                    : effectiveStudentProfile
                    ? `${effectiveStudentProfile.fullName} (SMS: ${effectiveStudentProfile.phone})`
                    : t.toolbar.graduateView)}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setActiveTab('overview')}
                className="px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap text-slate-600 hover:text-slate-900"
              >
                {t.toolbar.home}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'about' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.toolbar.about}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('accredited')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'accredited' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.toolbar.accreditedOpportunities}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('mentors')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'mentors' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.toolbar.mentors}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('student')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'student' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.toolbar.graduateView}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('organization')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'organization'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                {t.toolbar.organizationView}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('skills')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'skills' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.toolbar.digitalSkills}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('safety')}
                className={`px-3 py-1.5 font-medium rounded-md transition-colors whitespace-nowrap ${
                  activeTab === 'safety' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
                }`}
              >
                {t.toolbar.safetyGuide}
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="flex-1">
        {!authReady ? (
          <div className="max-w-7xl mx-auto px-6 py-16 text-sm text-slate-500">...</div>
        ) : activeTab === 'overview' ? (
          <LandingSection
            isSignedIn={activeStudentSession}
            onEnterStudent={() => setActiveTab('student')}
            onEnterOrganization={() =>
              user && !user.isAnonymous ? setActiveTab('organization') : setActiveTab('organization')
            }
            onNavigateTab={setActiveTab}
          />
        ) : activeTab === 'about' ? (
          <AboutPage onNavigateTab={setActiveTab} />
        ) : activeTab === 'accredited' ? (
          <AccreditedOpportunities
            profile={effectiveStudentProfile}
            onNavigateTab={setActiveTab}
          />
        ) : activeTab === 'mentors' ? (
          <MentorsDirectory
            profile={effectiveStudentProfile}
            onNavigateTab={setActiveTab}
          />
        ) : activeTab === 'student' ? (
          activeStudentSession ? (
            <StudentWorkspace
              userEmail={user?.email || ''}
              userName={user?.displayName || effectiveStudentProfile?.fullName || ''}
              profile={effectiveStudentProfile}
              programs={combinedOpenPrograms}
              applications={studentApplications}
              alerts={alerts}
              onSaveProfile={handleSaveStudentProfile}
              onRefreshMatches={handleRefreshStudentAlerts}
              onApplyProgram={handleApplyProgram}
              onMarkAlertRead={handleMarkAlertRead}
              onNavigateTab={setActiveTab}
            />
          ) : (
            <SignInCard
              roleLabel={t.signIn.graduatePortal}
              portalType="student"
              allowNoEmail={true}
              authError={authError}
              onGoogleSignIn={() => handleSignIn('student')}
              onPhoneOnlySignIn={handlePhoneOnlySignIn}
            />
          )
        ) : activeTab === 'organization' ? (
          activePartnerSession ? (
            <OrganizationWorkspace
              userEmail={user?.email || effectiveOrgProfile?.coordinatorEmail || ''}
              userName={user?.displayName || effectiveOrgProfile?.coordinatorName || ''}
              isCloudPartner={Boolean(user && !user.isAnonymous)}
              partnerAccountLabel={
                user?.email ||
                (localPartnerOrg
                  ? `${localPartnerOrg.coordinatorName} (${localPartnerOrg.orgName})`
                  : '')
              }
              orgProfile={effectiveOrgProfile}
              myPrograms={effectiveMyOrgPrograms}
              allReadiness={allReadiness}
              incomingApplications={orgApplications}
              onSaveOrgProfile={handleSaveOrgProfile}
              onCreateProgram={handleCreateProgram}
              onSeedSamplePrograms={handleSeedSamplePrograms}
              onDispatchBatchAlerts={handleDispatchBatchAlerts}
              onUpdateApplicationStatus={handleUpdateApplicationStatus}
              onPartnerGoogleSignIn={() => handleSignIn('organization')}
              onPartnerSignOut={handlePartnerSignOut}
            />
          ) : (
            <SignInCard
              roleLabel={t.signIn.partnerPortal}
              portalType="organization"
              allowNoEmail={true}
              authError={authError}
              onGoogleSignIn={() => handleSignIn('organization')}
              onPartnerAccessSignIn={handlePartnerAccessSignIn}
            />
          )
        ) : activeTab === 'skills' ? (
          <DigitalSkillsHub
            isSignedIn={activeStudentSession}
            completedModuleIds={effectiveStudentProfile?.completedModules ?? []}
            onCompleteModule={handleCompleteSkillModule}
            onRequireSignIn={() => setActiveTab('student')}
          />
        ) : (
          <DigitalSafetyAcademy
            isSignedIn={activeStudentSession}
            safetyQuizPassed={effectiveStudentProfile?.safetyQuizPassed ?? false}
            onPassSafetyQuiz={handlePassSafetyQuiz}
          />
        )}
      </main>

      <footer className="border-t-2 border-teal-600 bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-teal-100/90 font-medium">{t.footer.tagline}</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className="text-slate-200 hover:text-teal-300 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {t.footer.home}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('about')}
              className="text-slate-200 hover:text-teal-300 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {t.footer.about}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mentors')}
              className="text-slate-200 hover:text-teal-300 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {t.footer.mentors}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('skills')}
              className="text-slate-200 hover:text-teal-300 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {t.footer.digitalSkills}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('safety')}
              className="text-slate-200 hover:text-teal-300 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {t.footer.antiScamGuide}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('organization')}
              className="text-slate-200 hover:text-teal-300 transition-colors font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 rounded"
            >
              {t.footer.partnerPortal}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <MainApp />
      </I18nProvider>
    </ErrorBoundary>
  );
}
