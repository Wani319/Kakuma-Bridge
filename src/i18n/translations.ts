import type { Language } from './I18nContext';

export interface Translations {
  brand: string;
  nav: {
    opportunities: string;
    mentors: string;
    pathways: string;
    digitalSkills: string;
    safetyGuide: string;
    partnerPortal: string;
    about: string;
    signIn: string;
    signOut: string;
  };
  langBar: {
    label: string;
    english: string;
    kiswahili: string;
    arabic: string;
  };
  toolbar: {
    home: string;
    signedInAs: string;
    accreditedOpportunities: string;
    mentors: string;
    graduateView: string;
    organizationView: string;
    digitalSkills: string;
    safetyGuide: string;
    about: string;
  };
  footer: {
    tagline: string;
    home: string;
    about: string;
    mentors: string;
    digitalSkills: string;
    antiScamGuide: string;
    partnerPortal: string;
  };
  landing: {
    kicker: string;
    headline: string;
    subtitle: string;
    ctaOpportunities: string;
    ctaGraduateOpen: string;
    ctaGraduateSignIn: string;
    ctaPartnerOpen: string;
    ctaPartnerSignIn: string;
    footnote: string;
    heroFallbackTitle: string;
    heroFallbackSub: string;
    kpis: {
      gradesTitle: string;
      gradesVal: string;
      gradesDesc: string;
      docsTitle: string;
      docsVal: string;
      docsDesc: string;
      privacyTitle: string;
      privacyVal: string;
      privacyDesc: string;
      alertsTitle: string;
      alertsVal: string;
      alertsDesc: string;
    };
    pillars: {
      p1Kicker: string;
      p1Title: string;
      p1Desc: string;
      p1Action: string;
      p2Kicker: string;
      p2Title: string;
      p2Desc: string;
      p2Action: string;
      p3Kicker: string;
      p3Title: string;
      p3Desc: string;
      p3Action: string;
    };
    missionVision: {
      missionLabel: string;
      missionStatement: string;
      missionDetail: string;
      commitments: {
        c1Title: string;
        c1Desc: string;
        c2Title: string;
        c2Desc: string;
        c3Title: string;
        c3Desc: string;
      };
      visionLabel: string;
      visionStatement: string;
      visionDetail: string;
      horizonItems: {
        h1Num: string;
        h1Text: string;
        h2Num: string;
        h2Text: string;
        h3Num: string;
        h3Text: string;
      };
      ctaPrimary: string;
    };
  };
  signIn: {
    titlePrefix: string;
    graduatePortal: string;
    partnerPortal: string;
    subtitleBoth: string;
    subtitleOrg: string;
    tabGoogle: string;
    tabNoEmail: string;
    btnGoogle: string;
    noGmailHint: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    phoneLabel: string;
    campSectionLabel: string;
    kcseGradeLabel: string;
    btnContinueNoEmail: string;
    creatingSession: string;
    noEmailNote: string;
    errName: string;
    errPhone: string;
    subtitleOrgBoth: string;
    tabOrgGoogle: string;
    tabOrgAccess: string;
    orgNoGmailHint: string;
    orgNameLabel: string;
    orgNamePlaceholder: string;
    coordNameLabel: string;
    coordNamePlaceholder: string;
    coordContactLabel: string;
    coordContactPlaceholder: string;
    coordZoneLabel: string;
    btnOrgContinue: string;
    creatingOrgSession: string;
    orgLocalNote: string;
    errOrgName: string;
    errCoordName: string;
    errCoordContact: string;
  };
  accredited: {
    kicker: string;
    title: string;
    subtitle: string;
    matchesFound: string;
    gradeLabel: string;
    careerLabel: string;
    haveRefugeeId: string;
    haveTravelDoc: string;
    modulesDone: string;
    boostReadiness: string;
    filterAll: string;
    filterEligible: string;
    eligibleTag: string;
    reviewTag: string;
    baseKcse: string;
    ageLabel: string;
    gradeNuance: string;
    requiredDocs: string;
    safeVerify: string;
    hideReq: string;
    showReq: string;
    officialPage: string;
  };
  student: {
    calloutTitlePrefix: string;
    calloutOf: string;
    calloutTitleSuffix: string;
    calloutDesc: string;
    inspectAccredited: string;
    kpiGradeTitle: string;
    setupNeeded: string;
    completeProfileBelow: string;
    kpiEligibleTitle: string;
    matchedOutOf: string;
    openBlindCohorts: string;
    kpiAlertsTitle: string;
    sentVia: string;
    kpiSkillsTitle: string;
    openLearningHub: string;
    profileTitle: string;
    profileDesc: string;
    fullName: string;
    campSection: string;
    kcseMeanGrade: string;
    careerDream: string;
    smsPhone: string;
    alertPref: string;
    prefSmsOnly: string;
    prefBoth: string;
    prefEmailOnly: string;
    emailLabel: string;
    emailPlaceholder: string;
    docsAvailable: string;
    docKcseSlip: string;
    docRefugeeId: string;
    docTravelDoc: string;
    savingMatching: string;
    saveProfileBtn: string;
    alertsTitle: string;
    alertsDesc: string;
    checkNewAlerts: string;
    noAlertsTitle: string;
    noAlertsDesc: string;
    toLabel: string;
    smsFrom: string;
    charsLabel: string;
    subjectLabel: string;
    orgShielded: string;
    appliedBadge: string;
    applyNow: string;
    catalogTitle: string;
    catalogDesc: string;
    filterAllOpen: string;
    filterEligibleNow: string;
    filterNoTravelDoc: string;
    noMatchTitle: string;
    noMatchDesc: string;
    weeksLabel: string;
    anonPartner: string;
    eligibleLabel: string;
    actionNeededLabel: string;
    minKcse: string;
    seatsOpen: string;
    travelDocRequired: string;
    noTravelDocNeeded: string;
    skillsLabel: string;
    modulesSuffix: string;
    motivationLabel: string;
    cancel: string;
    submitting: string;
    confirmApp: string;
    blindVerified: string;
    appSubmitted: string;
    saveProfileToApply: string;
    applyToCohort: string;
    criteriaNotMet: string;
    myAppsTitle: string;
    noAppsText: string;
    colRef: string;
    colTitle: string;
    colChannel: string;
    colStatus: string;
  };
  org: {
    kpiPrivacyTitle: string;
    kpiPrivacyVal: string;
    kpiPrivacyDesc: string;
    kpiPublishedTitle: string;
    kpiPublishedDesc: string;
    kpiSeatsTitle: string;
    kpiSeatsDesc: string;
    kpiAppsTitle: string;
    kpiAppsDesc: string;
    identityTitle: string;
    identityDesc: string;
    orgNameLabel: string;
    coordNameLabel: string;
    coordZoneLabel: string;
    coordEmailLabel: string;
    coordPhoneLabel: string;
    savingOrg: string;
    updateOrgBtn: string;
    registerOrgBtn: string;
    demoPrompt: string;
    loadingSamples: string;
    loadSamplesBtn: string;
    publishTitle: string;
    publishDesc: string;
    progTitleLabel: string;
    progTitlePlaceholder: string;
    categoryLabel: string;
    participantsNeeded: string;
    minKcseGrade: string;
    digitalModules: string;
    durationWeeks: string;
    targetCareerTrack: string;
    allCareerTracks: string;
    alertDispatchChannel: string;
    scopeLabel: string;
    scopePlaceholder: string;
    reqRefugeeId: string;
    reqTravelDoc: string;
    publishing: string;
    publishBtn: string;
    matcherTitle: string;
    matcherDesc: string;
    noProgramsMatcher: string;
    matchedCandidates: string;
    sendAlertsBtn: string;
    noMatchedStudents: string;
    colAlias: string;
    colZone: string;
    colKcse: string;
    colDream: string;
    colDocs: string;
    colModules: string;
    queueTitle: string;
    noAppsYet: string;
    colCohortRef: string;
    colCandidate: string;
    colKcseSkills: string;
    colMotivation: string;
    colDecision: string;
    finalized: string;
    shortlist: string;
    acceptSeat: string;
    waitlist: string;
    sessionTitle: string;
    sessionCloudBadge: string;
    sessionLocalBadge: string;
    sessionCloudDesc: string;
    sessionLocalDesc: string;
    switchGoogleBtn: string;
    signOutPortalBtn: string;
  };
  skills: {
    kicker: string;
    title: string;
    desc: string;
    modulesCompleted: string;
    signInToSave: string;
    minLabel: string;
    completedLabel: string;
    readyLabel: string;
    modulePrefix: string;
    minutesWord: string;
    inProgressLabel: string;
    fieldTipPrefix: string;
    quizTitle: string;
    quizDesc: string;
    savingProgress: string;
    reverifyMastery: string;
    completeAndSave: string;
    msgUnanswered: string;
    msgReviewPrefix: string;
    msgPassSignIn: string;
    msgPassSaved: string;
  };
  safety: {
    kicker: string;
    title: string;
    desc: string;
    ruleGradTitle: string;
    ruleGradBody: string;
    ruleOrgTitle: string;
    ruleOrgBody: string;
    inspectorTitle: string;
    inspectorDesc: string;
    tryExampleBtn: string;
    messageLabel: string;
    messagePlaceholder: string;
    diagnosticResult: string;
    nextStepPrefix: string;
    drillTitle: string;
    drillDesc: string;
    filterAllCases: string;
    filterStudents: string;
    filterOrgs: string;
    scenarioSuffix: string;
    btnReportScam: string;
    btnMarkSafe: string;
    correctPrefix: string;
    reviewPrefix: string;
    isScamText: string;
    isSafeText: string;
    signalsPrefix: string;
    allVerifiedTitle: string;
    safetySavedDesc: string;
    safetySavePromptDesc: string;
    savingBtn: string;
    saveSafetyBtn: string;
    riskHigh: string;
    riskCaution: string;
    riskSafe: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    portraitCaptionName: string;
    portraitCaptionRole: string;
    portraitAlt: string;
    storyHeading: string;
    storyP1: string;
    storyP2: string;
    storyP3: string;
    quoteText: string;
    quoteAuthor: string;
    quoteRole: string;
    problemsHeading: string;
    problemsDesc: string;
    p1Num: string;
    p1Title: string;
    p1Body: string;
    p2Num: string;
    p2Title: string;
    p2Body: string;
    p3Num: string;
    p3Title: string;
    p3Body: string;
    p4Num: string;
    p4Title: string;
    p4Body: string;
    ctaTitle: string;
    ctaDesc: string;
    ctaOpportunities: string;
    ctaStudent: string;
    ctaPartner: string;
  };
  mentorsPage: {
    kicker: string;
    title: string;
    subtitle: string;
    statVerifiedCount: string;
    statFeeLabel: string;
    statFeeValue: string;
    statRequestsLabel: string;
    antiScamTitle: string;
    antiScamDesc: string;
    antiScamLink: string;
    searchPlaceholder: string;
    locationAll: string;
    locationKakuma: string;
    locationKalobeyei: string;
    locationOnline: string;
    trackAll: string;
    verifiedTag: string;
    zeroFeeBadge: string;
    experienceSuffix: string;
    languagesLabel: string;
    availabilityLabel: string;
    verificationCheckLabel: string;
    verifyPortalLink: string;
    requestBtn: string;
    requestedBtn: string;
    emptyTitle: string;
    emptyDesc: string;
    resetFilters: string;
    myRequestsTitle: string;
    myRequestsClear: string;
    modalTitlePrefix: string;
    modalSubtitle: string;
    modalTopicLabel: string;
    modalTopics: string[];
    modalChannelLabel: string;
    modalChannels: string[];
    modalContactLabel: string;
    modalContactPlaceholder: string;
    modalMessageLabel: string;
    modalMessagePlaceholder: string;
    modalPledge: string;
    modalCancel: string;
    modalSubmit: string;
    errContact: string;
    errMessage: string;
    errPledge: string;
    requestSentBanner: string;
  };
  domains: {
    categories: Record<string, string>;
    tracks: Record<string, string>;
    statuses: Record<string, string>;
    channels: Record<string, string>;
    kcseBands: Record<string, string>;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'Kakuma Bridge',
    nav: {
      opportunities: 'Opportunities',
      mentors: 'Mentors',
      pathways: 'Pathways',
      digitalSkills: 'Digital Skills',
      safetyGuide: 'Safety Guide',
      partnerPortal: 'Partner Portal',
      about: 'About',
      signIn: 'Sign In',
      signOut: 'Sign Out',
    },
    langBar: {
      label: 'Language',
      english: 'English',
      kiswahili: 'Kiswahili',
      arabic: 'العربية',
    },
    toolbar: {
      home: 'Home',
      signedInAs: 'Signed in as',
      accreditedOpportunities: 'Accredited Opportunities',
      mentors: 'Verified Mentors',
      graduateView: 'Graduate View',
      organizationView: 'Organization View',
      digitalSkills: 'Digital Skills',
      safetyGuide: 'Safety Guide',
      about: 'About',
    },
    footer: {
      tagline: 'Kakuma Bridge · Supporting Form Four Graduates Across Kakuma 1–4 & Kalobeyei',
      home: 'Home & Mission',
      about: 'About & Story',
      mentors: 'Verified Mentors',
      digitalSkills: 'Digital Skills',
      antiScamGuide: 'Anti-Scam Guide',
      partnerPortal: 'Partner Portal',
    },
    landing: {
      kicker: 'Kakuma Refugee Camp · Form Four Post-Secondary Network',
      headline: 'Every Form Four graduate deserves a real next step',
      subtitle:
        'Whether your KCSE result is an A or a D-, Kakuma Bridge matches your grade, career dream, and available documents to verified bridging courses, vocational cohorts, and scholarships—while keeping partner organizations anonymous until shortlisting.',
      ctaOpportunities: 'Check Eligible Opportunities',
      ctaGraduateOpen: 'Open Graduate Portal',
      ctaGraduateSignIn: 'Graduate Sign In (Email or Phone)',
      ctaPartnerOpen: 'Open Partner Portal',
      ctaPartnerSignIn: 'Partner Portal',
      footnote:
        'Free for all Kakuma & Kalobeyei graduates · Sign in with Google or mobile phone (no email required) · Zero application fees',
      heroFallbackTitle: 'Kakuma Community Learning Hub',
      heroFallbackSub: 'Structured pathways for KCSE graduates across Kakuma 1–4 and Kalobeyei',
      kpis: {
        gradesTitle: 'KCSE Grades Covered',
        gradesVal: 'A to E',
        gradesDesc: 'No graduate is left idle—lower grades connect directly to bridging & trades.',
        docsTitle: 'Document-Aware Matching',
        docsVal: '3 Tiers',
        docsDesc: 'Filters options by KCSE slip, Refugee ID, or Travel Document availability.',
        privacyTitle: 'Organization Privacy',
        privacyVal: '100% Blind',
        privacyDesc: 'Partner names and staff contacts stay shielded from spam until shortlisting.',
        alertsTitle: 'Alert Channels',
        alertsVal: 'SMS & Email',
        alertsDesc: 'Reaches graduates on basic feature phones as soon as eligible seats open.',
      },
      pillars: {
        p1Kicker: '01. Blind Partner Matching',
        p1Title: 'Organizations set quotas, not public forms',
        p1Desc:
          'Instead of posting endless WhatsApp forms and sorting unqualified applications, partners specify seat counts, KCSE floors, and document rules while remaining anonymous.',
        p1Action: 'Open Partner Portal',
        p2Kicker: '02. Practical Digital Skills',
        p2Title: 'Build readiness while waiting for seats',
        p2Desc:
          'Four structured modules teach document scanning, formal emails, spreadsheets, and mobile money ledgers—keeping youth engaged and unlocking higher-tier cohorts.',
        p2Action: 'Start Learning Modules',
        p3Kicker: '03. Anti-Scam Safety',
        p3Title: 'Protect graduates and NGOs from fraud',
        p3Desc:
          'Interactive scam training and a live message checker help students spot fake M-Pesa scholarship fees and help organizations prevent identity impersonation.',
        p3Action: 'Open Safety Guide',
      },
      missionVision: {
        missionLabel: 'Our Mission',
        missionStatement:
          'Connect every Form Four graduate to a verified next step—without leaving lower grades behind or exposing partner organizations.',
        missionDetail:
          'After KCSE results arrive, too many Kakuma and Kalobeyei youth lose momentum to idle time, substance abuse, or forced career changes when scholarships require travel documents and top marks. Kakuma Bridge turns scattered posts into blind partner matching, SMS alerts, digital skills, and scam protection.',
        commitments: {
          c1Title: 'Every Grade Included (A–E)',
          c1Desc:
            'Graduates with D or E grades connect directly to solar trades, crafts, and bridging tracks instead of dead ends.',
          c2Title: 'Blind Partner Privacy',
          c2Desc:
            'Organizations set quotas and rules once while staying shielded from WhatsApp spam until shortlisting.',
          c3Title: 'Zero-Fee & Phone-First',
          c3Desc:
            'Free forever with SMS-only sign-in so students without Gmail or smartphones are never excluded.',
        },
        visionLabel: 'Our Vision',
        visionStatement:
          'A self-reliant Kakuma and Kalobeyei where no graduate’s potential is lost to missing paperwork, low grades, or fraud.',
        visionDetail:
          'Building a transparent, trusted bridge from Form Four classrooms to accredited regional degrees, technical workshops, and dignified work.',
        horizonItems: {
          h1Num: '01',
          h1Text: 'Direct post-KCSE pathway matching within 30 days of national results',
          h2Num: '02',
          h2Text: 'Document-aware filtering across KCSE slips, Refugee IDs, and Travel Documents',
          h3Num: '03',
          h3Text: 'Scam-resilient youth and verified local or global NGOs in one trusted network',
        },
        ctaPrimary: 'Explore Accredited Pathways',
      },
    },
    signIn: {
      titlePrefix: 'Sign in to',
      graduatePortal: 'Graduate Pathways Portal',
      partnerPortal: 'Partner Organization Portal',
      subtitleBoth:
        'Use Google if you have an email address, or sign in with your mobile phone number if you do not have an email.',
      subtitleOrg:
        'Partner organizations require verified Google email sign-in to keep coordinator records protected.',
      tabGoogle: 'Sign in with Email (Google)',
      tabNoEmail: 'No Email? Use Phone & Name',
      btnGoogle: 'Continue with Google',
      noGmailHint: 'No Gmail account? Switch to "No Email? Use Phone & Name" above.',
      fullNameLabel: 'Student Full Name',
      fullNamePlaceholder: 'e.g., Amina Hassan',
      phoneLabel: 'Mobile Number (for SMS Alerts)',
      campSectionLabel: 'Camp Section',
      kcseGradeLabel: 'KCSE Mean Grade',
      btnContinueNoEmail: 'Continue Without Email',
      creatingSession: 'Creating SMS Student Session...',
      noEmailNote:
        'Your profile defaults to SMS alerts so you never need an email address to check eligibility or receive opportunities.',
      errName: 'Please enter your full name.',
      errPhone: 'Please enter a valid mobile number for SMS alerts (e.g., +254712345678).',
      subtitleOrgBoth:
        'Sign in with your organization Google account for verified cloud sync, or use Coordinator Access if your team does not use Gmail.',
      tabOrgGoogle: 'Google Sign-In (Cloud Sync)',
      tabOrgAccess: 'No Gmail? Coordinator Access',
      orgNoGmailHint:
        'Coordinator without a Gmail account? Switch to "No Gmail? Coordinator Access" above.',
      orgNameLabel: 'Organization Name (Kept Confidential)',
      orgNamePlaceholder: 'e.g., Turkana Solar Youth Initiative',
      coordNameLabel: 'Coordinator Full Name',
      coordNamePlaceholder: 'e.g., Samuel Lopeyok',
      coordContactLabel: 'Coordinator Phone or Work Email',
      coordContactPlaceholder: 'e.g., +254720000199 or desk@ngo.org',
      coordZoneLabel: 'Camp Office Zone',
      btnOrgContinue: 'Sign In to Partner Portal',
      creatingOrgSession: 'Starting Partner Session...',
      orgLocalNote:
        'Organization details remain strictly confidential and hidden from students. Connect Google anytime inside the portal for cloud sync.',
      errOrgName: 'Please enter your organization name.',
      errCoordName: 'Please enter the coordinator full name.',
      errCoordContact: 'Please enter a valid coordinator phone number or work email.',
    },
    accredited: {
      kicker: 'Verified Directory · Real Accredited Pathways for Kakuma & Kenyan Graduates',
      title: 'Check your eligibility across real, credited opportunities',
      subtitle:
        'Every program below is run by a recognized humanitarian, university, or national training body. Adjust your KCSE grade and documents below to see which pathways you qualify for today.',
      matchesFound: 'Accredited Matches Found',
      gradeLabel: 'Your KCSE Mean Grade',
      careerLabel: 'Career Interest',
      haveRefugeeId: 'Have Refugee ID / Registration',
      haveTravelDoc: 'Have Travel Doc / Passport',
      modulesDone: 'Digital Modules Done',
      boostReadiness: 'Boost Readiness',
      filterAll: 'All Programs',
      filterEligible: 'Eligible Now',
      eligibleTag: 'Eligible',
      reviewTag: 'Review Criteria',
      baseKcse: 'Base KCSE:',
      ageLabel: 'Age:',
      gradeNuance: 'Grade Nuance',
      requiredDocs: 'Required Documents',
      safeVerify: 'Safe Verification & Application',
      hideReq: 'Hide Requirements',
      showReq: 'Documents & How to Apply',
      officialPage: 'Official Program Page',
    },
    student: {
      calloutTitlePrefix: 'You currently qualify for',
      calloutOf: 'of',
      calloutTitleSuffix: 'verified scholarships, degrees & TVET pathways',
      calloutDesc:
        'Includes UNHCR DAFI, WUSC SRP, Mastercard Foundation, Kepler/SNHU, Don Bosco Kakuma, Learning Lions & JRS.',
      inspectAccredited: 'Inspect Accredited Eligibility',
      kpiGradeTitle: 'KCSE Profile Grade',
      setupNeeded: 'Setup Needed',
      completeProfileBelow: 'Complete profile below',
      kpiEligibleTitle: 'Eligible Programs Now',
      matchedOutOf: 'Matched out of',
      openBlindCohorts: 'open blind cohorts',
      kpiAlertsTitle: 'Eligibility Alerts',
      sentVia: 'Sent via',
      kpiSkillsTitle: 'Digital Skills Completed',
      openLearningHub: 'Open Learning Hub',
      profileTitle: 'Your Graduate Profile',
      profileDesc:
        'Your name, phone, and email stay strictly private. Organizations only see anonymized grade and document readiness until you apply.',
      fullName: 'Full Name',
      campSection: 'Camp Section',
      kcseMeanGrade: 'KCSE Mean Grade',
      careerDream: 'Career Dream',
      smsPhone: 'SMS Phone Number',
      alertPref: 'Alert Preference',
      prefSmsOnly: 'SMS Only (No Email Needed)',
      prefBoth: 'Both SMS & Email',
      prefEmailOnly: 'Email Only',
      emailLabel: 'Email Address (Optional for SMS-only students)',
      emailPlaceholder: 'Optional — leave blank if using SMS only',
      docsAvailable: 'Documents Currently Available',
      docKcseSlip: 'KCSE Result Slip / School Leaving Certificate',
      docRefugeeId: 'Refugee ID / Alien Card',
      docTravelDoc: 'Passport or Convention Travel Document',
      savingMatching: 'Saving & Matching...',
      saveProfileBtn: 'Save Profile & Match Pathways',
      alertsTitle: 'Automated Eligibility Alerts (SMS & Email)',
      alertsDesc:
        'When a blind partner program matches your grade and documents, an alert is dispatched directly to your phone and inbox.',
      checkNewAlerts: 'Check for New Alerts',
      noAlertsTitle: 'No eligibility alerts yet',
      noAlertsDesc:
        'Save your graduate profile on the left (or ask a partner organization to publish open programs) to receive automatic SMS and Email match alerts.',
      toLabel: 'To:',
      smsFrom: 'SMS FROM: KAKUMABRIDGE',
      charsLabel: 'chars · Zero-fee verified alert',
      subjectLabel: 'Subject:',
      orgShielded: 'Organization identity shielded',
      appliedBadge: 'Applied',
      applyNow: 'Apply Now',
      catalogTitle: 'Matched Bridging, Vocational & Scholarship Pathways',
      catalogDesc:
        'Partner organization names and staff contacts are kept confidential. Apply with one verified profile.',
      filterAllOpen: 'All Open',
      filterEligibleNow: 'Eligible Now',
      filterNoTravelDoc: 'No Travel Doc Needed',
      noMatchTitle: 'No programs match this filter yet',
      noMatchDesc:
        'Switch to "All Open" or open the Partner Portal to publish or load sample Kakuma cohorts.',
      weeksLabel: 'weeks',
      anonPartner: 'Anonymous Partner',
      eligibleLabel: 'Eligible',
      actionNeededLabel: 'Action Needed',
      minKcse: 'Min KCSE:',
      seatsOpen: 'Seats:',
      travelDocRequired: 'Travel Doc Required',
      noTravelDocNeeded: 'No Travel Doc Needed',
      skillsLabel: 'Skills:',
      modulesSuffix: '+ modules',
      motivationLabel: 'Short Motivation Note (shared without exposing partner details)',
      cancel: 'Cancel',
      submitting: 'Submitting...',
      confirmApp: 'Confirm Application',
      blindVerified: 'Blind-verified listing',
      appSubmitted: 'Application Submitted',
      saveProfileToApply: 'Save profile above to apply',
      applyToCohort: 'Apply to Cohort',
      criteriaNotMet: 'Criteria Not Met',
      myAppsTitle: 'My Submitted Applications',
      noAppsText: 'You have not submitted any cohort applications yet.',
      colRef: 'Reference',
      colTitle: 'Program Title',
      colChannel: 'Alert Channel',
      colStatus: 'Status',
    },
    org: {
      kpiPrivacyTitle: 'Identity Protection',
      kpiPrivacyVal: 'Private',
      kpiPrivacyDesc: 'Students see anonymous reference codes only',
      kpiPublishedTitle: 'Published Cohorts',
      kpiPublishedDesc: 'Active blind matching listings',
      kpiSeatsTitle: 'Cohort Seats Filled',
      kpiSeatsDesc: 'Across all your target quotas',
      kpiAppsTitle: 'Incoming Applications',
      kpiAppsDesc: 'Pre-screened against your criteria',
      identityTitle: 'Confidential Partner Identity',
      identityDesc:
        'Isolated in Firestore private storage. Never exposed on student opportunity feeds.',
      orgNameLabel: 'Organization Name (Confidential)',
      coordNameLabel: 'Coordinator Name',
      coordZoneLabel: 'Camp Office Zone',
      coordEmailLabel: 'Coordinator Email',
      coordPhoneLabel: 'Coordinator Phone',
      savingOrg: 'Saving Partner Profile...',
      updateOrgBtn: 'Update Private Partner Profile',
      registerOrgBtn: 'Register Private Partner Profile',
      demoPrompt:
        'Preparing a quick demonstration? Seed three realistic Kakuma bridging & scholarship cohorts under your partner account.',
      loadingSamples: 'Loading Sample Cohorts...',
      loadSamplesBtn: 'Load Sample Kakuma Programs',
      publishTitle: 'Publish Blind Cohort & Eligibility Rules',
      publishDesc:
        'Set the exact number of seats you need and minimum grade/document rules. Qualified students are notified automatically without broadcasting your contact details.',
      progTitleLabel: 'Program Title',
      progTitlePlaceholder: 'e.g., Solar Microgrid Installation Bridging',
      categoryLabel: 'Category',
      participantsNeeded: 'Participants Needed',
      minKcseGrade: 'Min KCSE Grade',
      digitalModules: 'Digital Modules',
      durationWeeks: 'Duration (Weeks)',
      targetCareerTrack: 'Target Career Track',
      allCareerTracks: 'All Career Tracks',
      alertDispatchChannel: 'Alert Dispatch Channel',
      scopeLabel: 'Program Scope & Outcomes (Avoid putting org names here)',
      scopePlaceholder:
        'Describe curriculum, certification, and schedule without naming your organization...',
      reqRefugeeId: 'Requires Refugee ID / Alien Card',
      reqTravelDoc: 'Requires Travel Document / Passport',
      publishing: 'Publishing Blind Program...',
      publishBtn: 'Publish Blind Program',
      matcherTitle: 'Blind Candidate Matcher & Alert Dispatcher',
      matcherDesc:
        'Select one of your programs to inspect anonymized eligible graduates and send automated SMS/Email alerts in one click.',
      noProgramsMatcher:
        'Publish a program above (or load sample Kakuma programs) to view matched candidates.',
      matchedCandidates: 'Matched Anonymized Candidates:',
      sendAlertsBtn: 'Send Eligibility Alerts',
      noMatchedStudents:
        "No anonymized student profiles currently match this program's criteria.",
      colAlias: 'Candidate Alias',
      colZone: 'Zone',
      colKcse: 'KCSE',
      colDream: 'Career Dream',
      colDocs: 'Documents',
      colModules: 'Modules',
      queueTitle: 'Applicant Screening & Quota Enrollment',
      noAppsYet: 'No student applications received for your cohorts yet.',
      colCohortRef: 'Cohort Ref',
      colCandidate: 'Candidate',
      colKcseSkills: 'KCSE & Skills',
      colMotivation: 'Motivation Note',
      colDecision: 'Decision',
      finalized: 'Finalized',
      shortlist: 'Shortlist',
      acceptSeat: 'Accept Seat',
      waitlist: 'Waitlist',
      sessionTitle: 'Partner Organization Sign-In',
      sessionCloudBadge: 'Verified Google Account',
      sessionLocalBadge: 'Local Coordinator Session',
      sessionCloudDesc: 'Signed in as',
      sessionLocalDesc:
        'Local session active in this browser. Sign in with Google anytime to sync cohorts to the cloud.',
      switchGoogleBtn: 'Sign In / Switch Google Account',
      signOutPortalBtn: 'Sign Out of Partner Portal',
    },
    skills: {
      kicker: 'Digital Skills Hub · Low-Bandwidth Curriculum',
      title: 'Practical digital skills that unlock apprenticeships and bridging seats',
      desc: 'Complete short, focused modules designed for Form Four graduates in Kakuma. Each completed module immediately strengthens your student readiness profile and unlocks technical and remote-work cohorts.',
      modulesCompleted: 'Modules Completed:',
      signInToSave: 'Sign in to save progress',
      minLabel: 'min',
      completedLabel: 'Completed',
      readyLabel: 'Ready',
      modulePrefix: 'Module',
      minutesWord: 'minutes',
      inProgressLabel: 'In Progress',
      fieldTipPrefix: 'Field Tip:',
      quizTitle: 'Quick Mastery Check',
      quizDesc: 'Answer all questions correctly to mark this module complete.',
      savingProgress: 'Saving Progress...',
      reverifyMastery: 'Re-verify Mastery',
      completeAndSave: 'Complete Module & Save',
      msgUnanswered: 'Please select an answer for every question before submitting.',
      msgReviewPrefix: 'Review needed:',
      msgPassSignIn:
        'All answers correct! Sign in as a Graduate to save this module to your profile.',
      msgPassSaved:
        'Module passed and saved to your profile. Your program eligibility matches have been updated.',
    },
    safety: {
      kicker: 'Digital Safety & Anti-Scam Academy · Students & Partner Organizations',
      title: 'Spot fake scholarships, M-Pesa fee traps, and document-harvesting links',
      desc: 'Scammers target both hopeful Form Four graduates and NGO coordinators in Kakuma. Use this guide to inspect suspicious SMS or WhatsApp links and train your team before sharing any Refugee ID or applicant records.',
      ruleGradTitle: 'Rule for Graduates',
      ruleGradBody:
        'Legitimate bridging courses and scholarships NEVER demand M-Pesa registration fees or photos of your Refugee ID over random WhatsApp chats.',
      ruleOrgTitle: 'Rule for Organizations',
      ruleOrgBody:
        'Keep coordinator phone numbers private via blind matching and never export student phone lists to unverified Gmail or Yahoo addresses.',
      inspectorTitle: 'Suspicious Message & Link Inspector',
      inspectorDesc:
        'Paste any SMS, WhatsApp forward, or scholarship URL below to check for common fraud signals.',
      tryExampleBtn: 'Try Example Scam SMS',
      messageLabel: 'Message or Link Text',
      messagePlaceholder: 'Paste a suspicious WhatsApp, SMS, or email message here...',
      diagnosticResult: 'Diagnostic Result',
      nextStepPrefix: 'Next Step:',
      drillTitle: 'Scam Spotter Drill',
      drillDesc:
        'Practice classifying real SMS, WhatsApp, and Email messages targeting students and camp organizations.',
      filterAllCases: 'All Cases',
      filterStudents: 'For Students',
      filterOrgs: 'For Organizations',
      scenarioSuffix: 'Scenario',
      btnReportScam: 'Report as Scam',
      btnMarkSafe: 'Mark as Legitimate',
      correctPrefix: 'Correct:',
      reviewPrefix: 'Review:',
      isScamText: 'This is a Scam Attempt',
      isSafeText: 'This is Legitimate',
      signalsPrefix: 'Signals:',
      allVerifiedTitle: 'digital safety scenarios verified',
      safetySavedDesc: 'Digital Safety Readiness is saved on your graduate profile.',
      safetySavePromptDesc: 'Save your Digital Safety verification to your profile.',
      savingBtn: 'Saving...',
      saveSafetyBtn: 'Save Safety Verification',
      riskHigh: 'High Risk',
      riskCaution: 'Caution',
      riskSafe: 'Likely Safe',
    },
    about: {
      kicker: 'About Kakuma Bridge · Founder Story & Purpose',
      title: 'Why I built Kakuma Bridge for Form Four graduates in Kakuma',
      lead:
        'Every year after KCSE results are released in Kakuma Refugee Camp, talented youth face a sudden wall—not because they lack drive, but because the path after secondary school is broken for students and partners alike.',
      portraitCaptionName: 'Amos Wani',
      portraitCaptionRole: 'Founder & Builder · Kakuma Refugee Camp',
      portraitAlt: 'Portrait of Amos Wani, Founder of Kakuma Bridge',
      storyHeading: 'The Challenge I Witnessed in Our Community',
      storyP1:
        'After completing Form Four in Kakuma, graduates often have no clear guidance on what to do next. Students who scored lower grades frequently lose hope and risk drifting into drug abuse or crime simply because no structured bridging path finds them in time.',
      storyP2:
        'Even students with solid or top grades struggle. Some abandon their real career dreams and take random courses out of desperation. Others apply to competitive scholarships only to be blocked by missing documents—such as passports, travel documents, or timely refugee IDs—forcing them into casual labor or short bridging classes.',
      storyP3:
        'On the other side, organizations offering real bridging courses and vocational cohorts burn out reposting WhatsApp forms and manually filtering unqualified applicants—while online scammers exploit that confusion with fake M-Pesa fee traps.',
      quoteText:
        'A Form Four graduate’s grade or missing travel document should never end their future. When we match youth privately to verified partners—without exposing organizations to spam or students to scams—every graduate in Kakuma earns a real next step.',
      quoteAuthor: 'Amos Wani',
      quoteRole: 'Founder, Kakuma Bridge · Kakuma Refugee Camp',
      problemsHeading: 'Four Problems Kakuma Bridge Solves End-to-End',
      problemsDesc:
        'Instead of scattered links and manual forms, one quiet system serves both graduates and partner organizations.',
      p1Num: '01',
      p1Title: 'No Graduate Left Idle (Grades A–E)',
      p1Body:
        'Matches lower-grade graduates directly to verified vocational trades and bridging tracks while guiding higher scorers to degrees and scholarships.',
      p2Num: '02',
      p2Title: 'Document-Aware Eligibility Filtering',
      p2Body:
        'Evaluates KCSE slips, Refugee IDs, and Travel Documents upfront so youth only apply to opportunities they actually qualify for—or see what is needed.',
      p3Num: '03',
      p3Title: 'Blind Partner Quotas & SMS Alerts',
      p3Body:
        'Organizations set exact seat counts and criteria without exposing staff contacts, while qualified students receive automatic SMS or email alerts even without Gmail.',
      p4Num: '04',
      p4Title: 'Practical Digital Skills & Anti-Scam Safety',
      p4Body:
        'Built-in low-bandwidth digital lessons keep youth productive while interactive scam drills teach both students and NGOs to spot fraud before sharing documents.',
      ctaTitle: 'See Kakuma Bridge in Action',
      ctaDesc:
        'Check verified accredited pathways, sign in with phone or email, or publish an anonymous partner cohort.',
      ctaOpportunities: 'Explore Accredited Opportunities',
      ctaStudent: 'Open Graduate Portal',
      ctaPartner: 'Open Partner Portal',
    },
    mentorsPage: {
      kicker: 'Audited Zero-Fee Mentorship Network · Kakuma, Kalobeyei & Alumni Volunteers',
      title: 'Verified Mentors Who Never Charge Students',
      subtitle:
        'Connect with 16 vetted educators, tech practitioners, trades masters, and refugee alumni guiding Form Four graduates to thrive in today’s AI, digital, green energy, and scholarship landscape.',
      statVerifiedCount: 'Verified Mentors',
      statFeeLabel: 'Strict Zero-Fee Rule',
      statFeeValue: 'KSH 0',
      statRequestsLabel: 'Your Free Requests',
      antiScamTitle: 'Anti-Scam Verification Rule: Real Mentors Never Ask for Money',
      antiScamDesc:
        'Every mentor listed here is audited through registered camp hubs, technical institutes, or official alumni networks. If anyone impersonating a mentor asks for M-Pesa, airtime, or registration cash, stop immediately and report them.',
      antiScamLink: 'Check Safety Academy',
      searchPlaceholder: 'Search mentor name, organization, skill, or topic...',
      locationAll: 'All Zones',
      locationKakuma: 'Kakuma 1–4',
      locationKalobeyei: 'Kalobeyei',
      locationOnline: 'Online / Alumni',
      trackAll: 'All Tracks',
      verifiedTag: 'Verified Zero-Fee',
      zeroFeeBadge: 'KSH 0 · No Fees',
      experienceSuffix: 'yrs experience',
      languagesLabel: 'Languages',
      availabilityLabel: 'Free Sessions',
      verificationCheckLabel: 'How verified',
      verifyPortalLink: 'Official partner link',
      requestBtn: 'Request Free Mentorship',
      requestedBtn: 'Free Request Sent',
      emptyTitle: 'No mentors match this filter yet',
      emptyDesc: 'Try clearing your search or selecting All Tracks to view all 16 verified mentors.',
      resetFilters: 'Show All Mentors',
      myRequestsTitle: 'Your Submitted Free Mentorship Requests',
      myRequestsClear: 'Clear History',
      modalTitlePrefix: 'Request Free Session with',
      modalSubtitle: 'Always KSH 0. Your request is logged locally with official anti-scam protection.',
      modalTopicLabel: 'What do you need guidance on?',
      modalTopics: [
        'Choosing a bridging or vocational course after KCSE',
        'Thriving in today’s digital / AI & remote work era',
        'Scholarship documents & personal statement review',
        'Building confidence and staying focused away from drugs',
      ],
      modalChannelLabel: 'Preferred Free Meeting Method',
      modalChannels: ['In-Person Camp Hub Desk', 'Free SMS Callback', 'Official Email'],
      modalContactLabel: 'Your Name & Phone or Hub Desk Contact',
      modalContactPlaceholder: 'e.g. Samuel Gatluak · 0712 345 678',
      modalMessageLabel: 'Your Question or Career Goal',
      modalMessagePlaceholder:
        'Share your KCSE grade, career dream, or challenge so your mentor can prepare useful advice...',
      modalPledge:
        'I understand verified Kakuma Bridge mentors NEVER ask for M-Pesa, airtime, or cash fees.',
      modalCancel: 'Cancel',
      modalSubmit: 'Send Free Request',
      errContact: 'Please enter your name and phone/contact so the mentor desk can reach you.',
      errMessage: 'Please write a short question or goal (at least 10 characters).',
      errPledge: 'Please confirm the zero-fee anti-scam pledge before sending.',
      requestSentBanner: 'Free mentorship request logged safely (KSH 0).',
    },
    domains: {
      categories: {
        'Bridging Course': 'Bridging Course',
        'Vocational Training': 'Vocational Training',
        'Scholarship Track': 'Scholarship Track',
        'Digital Apprenticeship': 'Digital Apprenticeship',
        'University Degree': 'University Degree',
        'TVET & Vocational': 'TVET & Vocational',
      },
      tracks: {
        'Software & Digital Work': 'Software & Digital Work',
        'Renewable Energy & Trades': 'Renewable Energy & Trades',
        'Healthcare & Community': 'Healthcare & Community',
        'Business & Entrepreneurship': 'Business & Entrepreneurship',
        'Education & Languages': 'Education & Languages',
        'All Tracks': 'All Tracks',
      },
      statuses: {
        submitted: 'submitted',
        shortlisted: 'shortlisted',
        accepted: 'accepted',
        waitlisted: 'waitlisted',
        sent: 'SENT',
        read: 'READ',
        applied: 'APPLIED',
      },
      channels: {
        SMS: 'SMS',
        Email: 'Email',
        Both: 'Both',
      },
      kcseBands: {
        'University & Full Scholarship Band': 'University & Full Scholarship Band',
        'University & Degree Band': 'University & Degree Band',
        'Diploma & Scholarship Prep Band': 'Diploma & Scholarship Prep Band',
        'University Minimum / Diploma Band': 'University Minimum / Diploma Band',
        'Diploma & Technical Bridging Band': 'Diploma & Technical Bridging Band',
        'Diploma Bridging & Trades Band': 'Diploma Bridging & Trades Band',
        'Certificate & Craft Bridging Band': 'Certificate & Craft Bridging Band',
        'Vocational & Artisan Bridging Band': 'Vocational & Artisan Bridging Band',
        'Foundation Skills & Apprenticeship Band': 'Foundation Skills & Apprenticeship Band',
        'Foundation Skills & Guided Bridging Band': 'Foundation Skills & Guided Bridging Band',
      },
    },
  },
  sw: {
    brand: 'Kakuma Bridge',
    nav: {
      opportunities: 'Fursa',
      mentors: 'Washauri',
      pathways: 'Njia za Masomo',
      digitalSkills: 'Ujuzi wa Kidijitali',
      safetyGuide: 'Usalama Mtandaoni',
      partnerPortal: 'Wadau',
      about: 'Kuhusu',
      signIn: 'Ingia',
      signOut: 'Toka',
    },
    langBar: {
      label: 'Lugha',
      english: 'English',
      kiswahili: 'Kiswahili',
      arabic: 'العربية',
    },
    toolbar: {
      home: 'Nyumbani',
      signedInAs: 'Umeingia kama',
      accreditedOpportunities: 'Fursa Zilizothibitishwa',
      mentors: 'Washauri Wamethibitishwa',
      graduateView: 'Mtazamo wa Mhitimu',
      organizationView: 'Mtazamo wa Shirika',
      digitalSkills: 'Ujuzi wa Kidijitali',
      safetyGuide: 'Usalama Mtandaoni',
      about: 'Kuhusu',
    },
    footer: {
      tagline: 'Kakuma Bridge · Kusaidia Wahitimu wa Kidato cha Nne Kakuma 1–4 na Kalobeyei',
      home: 'Nyumbani & Dhamira',
      about: 'Kuhusu Mwanzilishi',
      mentors: 'Washauri Wamethibitishwa',
      digitalSkills: 'Ujuzi wa Kidijitali',
      antiScamGuide: 'Mwongozo wa Kuzuia Utapeli',
      partnerPortal: 'Langoni la Mashirika',
    },
    landing: {
      kicker: 'Kambi ya Wakimbizi ya Kakuma · Mtandao wa Wahitimu wa Kidato cha Nne',
      headline: 'Kila mhitimu wa Kidato cha Nne anastahili hatua halisi inayofuata',
      subtitle:
        'Iwe matokeo yako ya KCSE ni A au D-, Kakuma Bridge inalinganisha daraja lako, ndoto yako ya taaluma, na hati ulizo nazo na kozi za daraja (bridging), mafunzo ya ufundi, na ufadhili wa masomo—huku ikilinda utambulisho wa mashirika hadi hatua ya mchujo.',
      ctaOpportunities: 'Angalia Fursa Zinazokufaa',
      ctaGraduateOpen: 'Fungua Lango la Mhitimu',
      ctaGraduateSignIn: 'Ingia Mhitimu (Barua Pepe au Simu)',
      ctaPartnerOpen: 'Fungua Lango la Shirika',
      ctaPartnerSignIn: 'Lango la Mashirika',
      footnote:
        'Bure kwa wahitimu wote wa Kakuma na Kalobeyei · Ingia kwa Google au namba ya simu (bila barua pepe) · Hakuna ada ya maombi',
      heroFallbackTitle: 'Kituo cha Mafunzo ya Jamii Kakuma',
      heroFallbackSub: 'Njia zilizopangwa kwa wahitimu wa KCSE Kakuma 1–4 na Kalobeyei',
      kpis: {
        gradesTitle: 'Madaraja ya KCSE Yanayokubalika',
        gradesVal: 'A hadi E',
        gradesDesc: 'Hakuna mhitimu anayeachwa nyuma—madaraja ya chini yanaunganishwa na ufundi na kozi za daraja.',
        docsTitle: 'Ulinganishaji wa Hati',
        docsVal: 'Ngazi 3',
        docsDesc: 'Huchuja fursa kulingana na cheti cha KCSE, Kitambulisho cha Mkimbizi, au hati ya kusafiria.',
        privacyTitle: 'Faragha ya Mashirika',
        privacyVal: 'Siri 100%',
        privacyDesc: 'Majina ya mashirika na namba za wahudumu hufichwa dhidi ya usumbufu hadi mchujo.',
        alertsTitle: 'Njia za Arifa',
        alertsVal: 'SMS & Barua Pepe',
        alertsDesc: 'Huwafikia wahitimu hata kwenye simu za kawaida nafasi zinapofunguliwa.',
      },
      pillars: {
        p1Kicker: '01. Ulinganishaji wa Siri wa Mashirika',
        p1Title: 'Mashirika huweka idadi na vigezo, si fomu za wazi',
        p1Desc:
          'Badala ya kutuma fomu za WhatsApp kila wakati, mashirika huweka idadi ya washiriki, daraja la KCSE, na hati zinazohitajika bila kufichua taarifa zao.',
        p1Action: 'Fungua Lango la Shirika',
        p2Kicker: '02. Ujuzi wa Kidijitali wa Vitendo',
        p2Title: 'Jenga utayari unaposubiri nafasi',
        p2Desc:
          'Moduli nne zinafundisha kuhifadhi hati, kuandika barua pepe rasmi, kutumia majedwali, na usimamizi wa fedha za simu ili kufungua fursa zaidi.',
        p2Action: 'Anza Moduli za Mafunzo',
        p3Kicker: '03. Usalama Dhidi ya Utapeli',
        p3Title: 'Linda wahitimu na mashirika dhidi ya ulaghai',
        p3Desc:
          'Mafunzo shirikishi na kikagua ujumbe husaidia wanafunzi kutambua utapeli wa ada za M-Pesa na kulinda mashirika dhidi ya uigaji wa utambulisho.',
        p3Action: 'Fungua Mwongozo wa Usalama',
      },
      missionVision: {
        missionLabel: 'Dhamira Yetu',
        missionStatement:
          'Kumunganisha kila mhitimu wa Kidato cha Nne na hatua halisi inayofuata—bila kuwaacha wenye madaraja ya chini wala kufichua mashirika.',
        missionDetail:
          'Baada ya matokeo ya KCSE kutoka, vijana wengi huko Kakuma na Kalobeyei hupoteza mwelekeo kutokana na kukosa nafasi, dawa za kulevya, au kulazimika kubadili taaluma pale ufadhili unapohitaji pasipoti na alama za juu. Kakuma Bridge hubadilisha machapisho yaliyotawanyika kuwa ulinganishaji wa siri, arifa za SMS, ujuzi wa kidijitali, na ulinzi dhidi ya utapeli.',
        commitments: {
          c1Title: 'Kila Daraja Linajumuishwa (A–E)',
          c1Desc:
            'Wahitimu wenye D au E wanaunganishwa moja kwa moja na ufundi wa sola, kazi za mikono, na kozi za daraja.',
          c2Title: 'Faragha ya Mashirika',
          c2Desc:
            'Mashirika huweka idadi ya nafasi na vigezo mara moja huku yakilindwa dhidi ya usumbufu hadi mchujo.',
          c3Title: 'Bila Ada & Simu Kwanza',
          c3Desc:
            'Ni bure kabisa na inaruhusu kuingia kwa SMS pekee ili wasio na Gmail wasibaki nyuma.',
        },
        visionLabel: 'Maono Yetu',
        visionStatement:
          'Jamii ya Kakuma na Kalobeyei inayojitegemea ambapo kipaji cha mhitimu hakipotei kwa kukosa hati, alama za chini, au utapeli.',
        visionDetail:
          'Kujenga daraja la uwazi na uaminifu kutoka madarasa ya sekondari hadi vyuo vikuu vinavyotambulika, karakana za ufundi, na ajira salama za kidijitali.',
        horizonItems: {
          h1Num: '01',
          h1Text: 'Ulinganishaji wa fursa ndani ya siku 30 baada ya matokeo ya KCSE kutangazwa',
          h2Num: '02',
          h2Text: 'Uchujaji unaozingatia cheti cha KCSE, Kitambulisho cha Mkimbizi, na Hati ya Kusafiria',
          h3Num: '03',
          h3Text: 'Vijana wanaojua kujilinda mtandaoni na mashirika yaliyothibitishwa katika mtandao mmoja',
        },
        ctaPrimary: 'Kagua Fursa Zilizothibitishwa',
      },
    },
    signIn: {
      titlePrefix: 'Ingia kwenye',
      graduatePortal: 'Lango la Njia za Wahitimu',
      partnerPortal: 'Lango la Mashirika Washirika',
      subtitleBoth:
        'Tumia Google kama una barua pepe, au ingia kwa namba yako ya simu na jina kama huna barua pepe.',
      subtitleOrg:
        'Mashirika washirika yanahitaji kuingia kwa barua pepe ya Google iliyothibitishwa ili kulinda rekodi za waratibu.',
      tabGoogle: 'Ingia kwa Barua Pepe (Google)',
      tabNoEmail: 'Huna Barua Pepe? Tumia Simu',
      btnGoogle: 'Endelea na Google',
      noGmailHint: 'Huna akaunti ya Gmail? Chagua "Huna Barua Pepe? Tumia Simu" hapo juu.',
      fullNameLabel: 'Jina Kamili la Mwanafunzi',
      fullNamePlaceholder: 'mf., Amina Hassan',
      phoneLabel: 'Namba ya Simu (kwa Arifa za SMS)',
      campSectionLabel: 'Sehemu ya Kambi',
      kcseGradeLabel: 'Daraja la KCSE',
      btnContinueNoEmail: 'Endelea Bila Barua Pepe',
      creatingSession: 'Inaunda Akaunti ya SMS...',
      noEmailNote:
        'Wasifu wako utapokea arifa kwa SMS ili usihitaji barua pepe kukagua ustahiki wako au kupokea fursa.',
      errName: 'Tafadhali weka jina lako kamili.',
      errPhone: 'Tafadhali weka namba sahihi ya simu kwa arifa za SMS (mf. +254712345678).',
      subtitleOrgBoth:
        'Ingia kwa akaunti ya Google ya shirika lako kwa hifadhi ya wingu, au tumia Ufikiaji wa Mratibu kama huna Gmail.',
      tabOrgGoogle: 'Ingia kwa Google (Wingu)',
      tabOrgAccess: 'Huna Gmail? Ufikiaji wa Mratibu',
      orgNoGmailHint:
        'Mratibu asiye na akaunti ya Gmail? Chagua "Huna Gmail? Ufikiaji wa Mratibu" hapo juu.',
      orgNameLabel: 'Jina la Shirika (Linahifadhiwa Siri)',
      orgNamePlaceholder: 'mf., Turkana Solar Youth Initiative',
      coordNameLabel: 'Jina Kamili la Mratibu',
      coordNamePlaceholder: 'mf., Samuel Lopeyok',
      coordContactLabel: 'Simu au Barua Pepe ya Kazi ya Mratibu',
      coordContactPlaceholder: 'mf., +254720000199 au desk@ngo.org',
      coordZoneLabel: 'Sehemu ya Ofisi Kambini',
      btnOrgContinue: 'Ingia Kwenye Lango la Shirika',
      creatingOrgSession: 'Inafungua Akaunti ya Shirika...',
      orgLocalNote:
        'Taarifa za shirika hubaki siri kabisa na hazionyeshwi kwa wanafunzi. Unaweza kuunganisha Google wakati wowote.',
      errOrgName: 'Tafadhali weka jina la shirika lako.',
      errCoordName: 'Tafadhali weka jina kamili la mratibu.',
      errCoordContact: 'Tafadhali weka namba sahihi ya simu au barua pepe ya mratibu.',
    },
    accredited: {
      kicker: 'Orodha Iliyothibitishwa · Fursa Halisi Zinazotambulika Kakuma na Kenya',
      title: 'Kagua ustahiki wako katika fursa halisi zinazoaminika',
      subtitle:
        'Kila programu hapa inaendeshwa na shirika la kimataifa, chuo kikuu, au taasisi ya mafunzo inayotambulika. Badilisha daraja lako la KCSE na hati zako kuona unazostahili leo.',
      matchesFound: 'Fursa Zinazokufaa',
      gradeLabel: 'Daraja Lako la KCSE',
      careerLabel: 'Taaluma Unayopenda',
      haveRefugeeId: 'Nina Kitambulisho cha Mkimbizi / Usajili',
      haveTravelDoc: 'Nina Pasipoti / Hati ya Kusafiria',
      modulesDone: 'Moduli za Kidijitali',
      boostReadiness: 'Ongeza Ujuzi',
      filterAll: 'Programu Zote',
      filterEligible: 'Unazostahili Sasa',
      eligibleTag: 'Unastahili',
      reviewTag: 'Kagua Vigezo',
      baseKcse: 'Kiwango cha KCSE:',
      ageLabel: 'Umri:',
      gradeNuance: 'Maelezo ya Daraja',
      requiredDocs: 'Hati Zinazohitajika',
      safeVerify: 'Uthibitisho Salama na Maombi',
      hideReq: 'Ficha Mahitaji',
      showReq: 'Hati & Jinsi ya Kuomba',
      officialPage: 'Tovuti Rasmi ya Programu',
    },
    student: {
      calloutTitlePrefix: 'Kwa sasa unastahili',
      calloutOf: 'kati ya',
      calloutTitleSuffix: 'fursa zilizothibitishwa za ufadhili, shahada na TVET',
      calloutDesc:
        'Inajumuisha UNHCR DAFI, WUSC SRP, Mastercard Foundation, Kepler/SNHU, Don Bosco Kakuma, Learning Lions & JRS.',
      inspectAccredited: 'Kagua Fursa Zilizothibitishwa',
      kpiGradeTitle: 'Daraja la KCSE',
      setupNeeded: 'Jaza Wasifu',
      completeProfileBelow: 'Kamilisha wasifu hapa chini',
      kpiEligibleTitle: 'Programu Zinazokufaa Sasa',
      matchedOutOf: 'Kati ya programu',
      openBlindCohorts: 'zilizo wazi',
      kpiAlertsTitle: 'Arifa za Ustahiki',
      sentVia: 'Zinatumwa kwa',
      kpiSkillsTitle: 'Ujuzi wa Kidijitali',
      openLearningHub: 'Fungua Kituo cha Mafunzo',
      profileTitle: 'Wasifu Wako wa Mhitimu',
      profileDesc:
        'Jina, simu, na barua pepe yako hubaki siri kabisa. Mashirika huona daraja na utayari wa hati bila jina hadi utakapoomba.',
      fullName: 'Jina Kamili',
      campSection: 'Sehemu ya Kambi',
      kcseMeanGrade: 'Daraja la KCSE',
      careerDream: 'Ndoto ya Taaluma',
      smsPhone: 'Namba ya Simu (SMS)',
      alertPref: 'Njia ya Arifa',
      prefSmsOnly: 'SMS Pekee (Bila Barua Pepe)',
      prefBoth: 'SMS na Barua Pepe',
      prefEmailOnly: 'Barua Pepe Pekee',
      emailLabel: 'Barua Pepe (Hiari kwa wanaotumia SMS pekee)',
      emailPlaceholder: 'Hiari — acha wazi ikiwa unatumia SMS pekee',
      docsAvailable: 'Hati Ulizo Nazo Kwa Sasa',
      docKcseSlip: 'Cheti / Matokeo ya KCSE au Leaving Certificate',
      docRefugeeId: 'Kitambulisho cha Mkimbizi / Alien Card',
      docTravelDoc: 'Pasipoti au Hati ya Kusafiria (Travel Document)',
      savingMatching: 'Inahifadhi & Kulinganisha...',
      saveProfileBtn: 'Hifadhi Wasifu & Tafuta Fursa',
      alertsTitle: 'Arifa za Kiotomatiki za Ustahiki (SMS & Barua Pepe)',
      alertsDesc:
        'Programu ya shirika inapolingana na daraja na hati zako, arifa hutumwa moja kwa moja kwenye simu na kikasha chako.',
      checkNewAlerts: 'Kagua Arifa Mpya',
      noAlertsTitle: 'Bado hakuna arifa za ustahiki',
      noAlertsDesc:
        'Hifadhi wasifu wako upande wa kushoto ili kupokea arifa za SMS na barua pepe fursa zinapofunguliwa.',
      toLabel: 'Kwa:',
      smsFrom: 'SMS KUTOKA: KAKUMABRIDGE',
      charsLabel: 'herufi · Arifa ya bure iliyothibitishwa',
      subjectLabel: 'Mada:',
      orgShielded: 'Utambulisho wa shirika umelindwa',
      appliedBadge: 'Umeshaomba',
      applyNow: 'Omba Sasa',
      catalogTitle: 'Kozi za Daraja, Ufundi na Ufadhili Zinazolingana',
      catalogDesc:
        'Majina ya mashirika washirika na mawasiliano yao hubaki siri. Omba kwa wasifu mmoja uliothibitishwa.',
      filterAllOpen: 'Zote Wazi',
      filterEligibleNow: 'Zinazokufaa Sasa',
      filterNoTravelDoc: 'Hazihitaji Pasipoti',
      noMatchTitle: 'Hakuna programu zinazolingana na kichujio hiki bado',
      noMatchDesc:
        'Badilisha hadi "Zote Wazi" au fungua Lango la Mashirika kuweka programu za mfano za Kakuma.',
      weeksLabel: 'wiki',
      anonPartner: 'Shirika la Siri',
      eligibleLabel: 'Unastahili',
      actionNeededLabel: 'Hatua Inahitajika',
      minKcse: 'KCSE ya Chini:',
      seatsOpen: 'Nafasi:',
      travelDocRequired: 'Hati ya Kusafiria Inahitajika',
      noTravelDocNeeded: 'Haihitaji Pasipoti',
      skillsLabel: 'Ujuzi:',
      modulesSuffix: '+ moduli',
      motivationLabel: 'Ujumbe Mfupi wa Nia (hautoi siri za shirika)',
      cancel: 'Ghairi',
      submitting: 'Inatuma...',
      confirmApp: 'Thibitisha Maombi',
      blindVerified: 'Orodha iliyothibitishwa kwa siri',
      appSubmitted: 'Maombi Yametumwa',
      saveProfileToApply: 'Hifadhi wasifu kwanza ili kuomba',
      applyToCohort: 'Omba Nafasi',
      criteriaNotMet: 'Vigezo Havijatimia',
      myAppsTitle: 'Maombi Yangu Yaliyotumwa',
      noAppsText: 'Bado hujatuma maombi yoyote.',
      colRef: 'Namba ya Kumbukumbu',
      colTitle: 'Jina la Programu',
      colChannel: 'Njia ya Arifa',
      colStatus: 'Hali',
    },
    org: {
      kpiPrivacyTitle: 'Ulinzi wa Utambulisho',
      kpiPrivacyVal: 'Siri',
      kpiPrivacyDesc: 'Wanafunzi huona namba ya kumbukumbu pekee',
      kpiPublishedTitle: 'Programu Zilizochapishwa',
      kpiPublishedDesc: 'Orodha za siri zinazoendelea',
      kpiSeatsTitle: 'Nafasi Zilizojazwa',
      kpiSeatsDesc: 'Katika nafasi zako zote ulizoweka',
      kpiAppsTitle: 'Maombi Yaliyopokelewa',
      kpiAppsDesc: 'Yamechujwa kulingana na vigezo vyako',
      identityTitle: 'Utambulisho wa Siri wa Shirika',
      identityDesc:
        'Umehifadhiwa faraghani kwenye Firestore. Hauonyeshwi kamwe kwa wanafunzi.',
      orgNameLabel: 'Jina la Shirika (Siri)',
      coordNameLabel: 'Jina la Mratibu',
      coordZoneLabel: 'Ofisi ya Kambi',
      coordEmailLabel: 'Barua Pepe ya Mratibu',
      coordPhoneLabel: 'Simu ya Mratibu',
      savingOrg: 'Inahifadhi Wasifu wa Shirika...',
      updateOrgBtn: 'Sasisha Wasifu wa Siri wa Shirika',
      registerOrgBtn: 'Sajili Wasifu wa Siri wa Shirika',
      demoPrompt:
        'Unatayarisha maonyesho ya haraka? Pakia programu 3 za mfano za Kakuma chini ya akaunti yako.',
      loadingSamples: 'Inapakia Programu za Mfano...',
      loadSamplesBtn: 'Pakia Programu za Mfano za Kakuma',
      publishTitle: 'Chapisha Programu ya Siri na Vigezo vya Ustahiki',
      publishDesc:
        'Weka idadi ya washiriki unaohitaji na vigezo vya daraja/hati. Wanafunzi wanaostahili watajulishwa kiotomatiki bila kutoa mawasiliano yako.',
      progTitleLabel: 'Jina la Programu',
      progTitlePlaceholder: 'mf., Mafunzo ya Ufungaji wa Umeme wa Jua',
      categoryLabel: 'Kundi',
      participantsNeeded: 'Idadi ya Washiriki',
      minKcseGrade: 'Daraja la Chini la KCSE',
      digitalModules: 'Moduli za Kidijitali',
      durationWeeks: 'Muda (Wiki)',
      targetCareerTrack: 'Taaluma Lengwa',
      allCareerTracks: 'Taaluma Zote',
      alertDispatchChannel: 'Njia ya Kutuma Arifa',
      scopeLabel: 'Maelezo ya Programu (Usiweke jina la shirika hapa)',
      scopePlaceholder: 'Elezea mafunzo, cheti na ratiba bila kutaja jina la shirika lako...',
      reqRefugeeId: 'Inahitaji Kitambulisho cha Mkimbizi / Alien Card',
      reqTravelDoc: 'Inahitaji Pasipoti / Hati ya Kusafiria',
      publishing: 'Inachapisha Programu ya Siri...',
      publishBtn: 'Chapisha Programu ya Siri',
      matcherTitle: 'Kilinganishi cha Wahitimu & Mtumaji wa Arifa',
      matcherDesc:
        'Chagua programu yako kuona wahitimu wanaostahili bila kufichua majina yao na kuwatumia arifa za SMS/Barua pepe kwa kubofya mara moja.',
      noProgramsMatcher: 'Chapisha programu hapo juu ili kuona wanafunzi wanaolingana.',
      matchedCandidates: 'Wahitimu Wanaostahili (Bila Majina):',
      sendAlertsBtn: 'Tuma Arifa za Ustahiki',
      noMatchedStudents: 'Hakuna wasifu wa mwanafunzi unaolingana na vigezo hivi kwa sasa.',
      colAlias: 'Namba ya Mhitimu',
      colZone: 'Sehemu',
      colKcse: 'KCSE',
      colDream: 'Ndoto ya Taaluma',
      colDocs: 'Hati',
      colModules: 'Moduli',
      queueTitle: 'Uchambuzi wa Maombi na Nafasi',
      noAppsYet: 'Bado hakuna maombi ya wanafunzi yaliyopokelewa.',
      colCohortRef: 'Kumbukumbu',
      colCandidate: 'Mhitimu',
      colKcseSkills: 'KCSE & Ujuzi',
      colMotivation: 'Ujumbe wa Nia',
      colDecision: 'Uamuzi',
      finalized: 'Imekamilika',
      shortlist: 'Chagua Mchujo',
      acceptSeat: 'Kubali Nafasi',
      waitlist: 'Orodha ya Kusubiri',
      sessionTitle: 'Kuingia kwa Shirika Mshirika',
      sessionCloudBadge: 'Akaunti Iliyothibitishwa ya Google',
      sessionLocalBadge: 'Kipindi cha Mratibu (Kwenye Kifaa)',
      sessionCloudDesc: 'Umeingia kama',
      sessionLocalDesc:
        'Kipindi hiki kinahifadhiwa kwenye kivinjari hiki. Ingia kwa Google wakati wowote ili kusawazisha kwenye wingu.',
      switchGoogleBtn: 'Ingia / Badilisha Akaunti ya Google',
      signOutPortalBtn: 'Toka Kwenye Lango la Shirika',
    },
    skills: {
      kicker: 'Kituo cha Ujuzi wa Kidijitali · Mafunzo Mepesi',
      title: 'Ujuzi wa kidijitali unaofungua mafunzo ya kazi na kozi za daraja',
      desc: 'Kamilisha moduli fupi zilizotengenezwa kwa wahitimu wa Kidato cha Nne huko Kakuma. Kila moduli unayomaliza huimarisha wasifu wako na kufungua fursa za kiufundi.',
      modulesCompleted: 'Moduli Zilizokamilika:',
      signInToSave: 'Ingia ili kuhifadhi maendeleo',
      minLabel: 'dak',
      completedLabel: 'Imekamilika',
      readyLabel: 'Tayari',
      modulePrefix: 'Moduli',
      minutesWord: 'dakika',
      inProgressLabel: 'Inaendelea',
      fieldTipPrefix: 'Dokezo la Vitendo:',
      quizTitle: 'Jaribio Fupi la Uelewa',
      quizDesc: 'Jibu maswali yote kwa usahihi ili kukamilisha moduli hii.',
      savingProgress: 'Inahifadhi Maendeleo...',
      reverifyMastery: 'Hakiki Tena Uelewa',
      completeAndSave: 'Kamilisha Moduli & Hifadhi',
      msgUnanswered: 'Tafadhali chagua jibu kwa kila swali kabla ya kuwasilisha.',
      msgReviewPrefix: 'Pitia tena:',
      msgPassSignIn:
        'Majibu yote ni sahihi! Ingia kama Mhitimu ili kuhifadhi moduli hii kwenye wasifu wako.',
      msgPassSaved:
        'Moduli imefaulu na kuhifadhiwa kwenye wasifu wako. Ustahiki wako wa programu umesasishwa.',
    },
    safety: {
      kicker: 'Chuo cha Usalama wa Kidijitali · Wanafunzi & Mashirika Washirika',
      title: 'Tambua ufadhili feki, mitego ya ada ya M-Pesa, na viungo vya wizi wa hati',
      desc: 'Matapeli hulenga wahitimu wa Kidato cha Nne na waratibu wa mashirika huko Kakuma. Tumia mwongozo huu kukagua ujumbe wa SMS au WhatsApp kabla ya kutuma Kitambulisho cha Mkimbizi au taarifa za waombaji.',
      ruleGradTitle: 'Kanuni kwa Wahitimu',
      ruleGradBody:
        'Kozi halisi na ufadhili wa masomo HAZITOZI ada ya usajili ya M-Pesa wala kuomba picha za Kitambulisho cha Mkimbizi kupitia WhatsApp.',
      ruleOrgTitle: 'Kanuni kwa Mashirika',
      ruleOrgBody:
        'Linda namba za simu za waratibu kupitia ulinganishaji wa siri na usitume orodha za simu za wanafunzi kwa anwani za Gmail au Yahoo zisizothibitishwa.',
      inspectorTitle: 'Kikagua Ujumbe na Viungo Vya Mashaka',
      inspectorDesc:
        'Bandika ujumbe wowote wa SMS, WhatsApp, au kiungo cha ufadhili hapa chini kukagua dalili za utapeli.',
      tryExampleBtn: 'Jaribu Mfano wa SMS ya Utapeli',
      messageLabel: 'Maandishi ya Ujumbe au Kiungo',
      messagePlaceholder: 'Bandika ujumbe wa WhatsApp, SMS, au barua pepe ya mashaka hapa...',
      diagnosticResult: 'Matokeo ya Ukaguzi',
      nextStepPrefix: 'Hatua Inayofuata:',
      drillTitle: 'Zoezi la Kutambua Utapeli',
      drillDesc:
        'Fanya mazoezi ya kutofautisha SMS, WhatsApp na barua pepe halisi dhidi ya utapeli unaolenga wanafunzi na mashirika.',
      filterAllCases: 'Mifano Yote',
      filterStudents: 'Kwa Wanafunzi',
      filterOrgs: 'Kwa Mashirika',
      scenarioSuffix: 'Tukio',
      btnReportScam: 'Ripoti kama Utapeli',
      btnMarkSafe: 'Weka kama Halali',
      correctPrefix: 'Sahihi:',
      reviewPrefix: 'Kagua Tena:',
      isScamText: 'Huu ni Jaribio la Utapeli',
      isSafeText: 'Huu ni Ujumbe Halali',
      signalsPrefix: 'Dalili:',
      allVerifiedTitle: 'matukio ya usalama wa kidijitali yamethibitishwa',
      safetySavedDesc: 'Uthibitisho wa Usalama wa Kidijitali umehifadhiwa kwenye wasifu wako.',
      safetySavePromptDesc: 'Hifadhi uthibitisho wako wa Usalama wa Kidijitali kwenye wasifu wako.',
      savingBtn: 'Inahifadhi...',
      saveSafetyBtn: 'Hifadhi Uthibitisho wa Usalama',
      riskHigh: 'Hatari Kubwa',
      riskCaution: 'Tahadhari',
      riskSafe: 'Inaonekana Salama',
    },
    about: {
      kicker: 'Kuhusu Kakuma Bridge · Hadithi ya Mwanzilishi na Kusudi',
      title: 'Kwa nini nilianzisha Kakuma Bridge kwa wahitimu wa Kidato cha Nne Kakuma',
      lead:
        'Kila mwaka baada ya matokeo ya KCSE kutangazwa katika Kambi ya Wakimbizi ya Kakuma, vijana wenye bidii hukutana na ukuta mkubwa—si kwa kukosa uwezo, bali kwa kukosa mfumo wa kuwaunganisha na fursa.',
      portraitCaptionName: 'Amos Wani',
      portraitCaptionRole: 'Mwanzilishi & Msanidi · Kambi ya Kakuma',
      portraitAlt: 'Picha ya Amos Wani, Mwanzilishi wa Kakuma Bridge',
      storyHeading: 'Changamoto Niliyoiona Katika Jamii Yetu',
      storyP1:
        'Baada ya kumaliza Kidato cha Nne huko Kakuma, wahitimu wengi hawajui hatua inayofuata. Wale waliopata alama za chini hukata tamaa na wengine hujikuta katika matumizi ya dawa za kulevya au uhalifu kwa kukosa kozi za daraja kwa wakati.',
      storyP2:
        'Hata waliopata alama nzuri au za juu hupata wakati mgumu. Wengine huacha ndoto zao na kusoma kozi zisizo chaguo lao, au hukosa ufadhili wa masomo kwa kukosa hati za kusafiria au vitambulisho vya ukimbizi kwa wakati—na kuishia kufanya vibarua.',
      storyP3:
        'Kwa upande wa mashirika yanayotoa kozi fupi na mafunzo, ni mzigo mkubwa kutuma matangazo ya maombi mara kwa mara na kuchuja wasiostahili—wakati huo huo matapeli wakizungusha jumbe feki za ada za M-Pesa.',
      quoteText:
        'Daraja la Kidato cha Nne au kukosa hati ya kusafiria hakupaswi kumaliza ndoto ya mwanafunzi. Tunapounganisha vijana kwa siri na mashirika yanayoaminika—bila kufichua mashirika kwa usumbufu wala wanafunzi kwa utapeli—kila mhitimu Kakuma hupata hatua halisi inayofuata.',
      quoteAuthor: 'Amos Wani',
      quoteRole: 'Mwanzilishi, Kakuma Bridge · Kambi ya Wakimbizi ya Kakuma',
      problemsHeading: 'Matatizo Manne Yanayotatuliwa na Kakuma Bridge',
      problemsDesc:
        'Badala ya viungo vilivyotawanyika na fomu nyingi za mikono, mfumo mmoja wa kuaminika unawahudumia wahitimu na mashirika washirika.',
      p1Num: '01',
      p1Title: 'Hakuna Mhitimu Anayeachwa Nyuma (A–E)',
      p1Body:
        'Huunganisha wenye alama za chini na mafunzo ya ufundi na kozi za daraja huku ikielekeza wenye alama za juu kwenye shahada na ufadhili.',
      p2Num: '02',
      p2Title: 'Uchujaji Unaolenga Hati Ulizo Nazo',
      p2Body:
        'Hukagua cheti cha KCSE, Kitambulisho cha Mkimbizi, na Hati ya Kusafiria mapema ili mwanafunzi aombe tu fursa anazostahili.',
      p3Num: '03',
      p3Title: 'Nafasi za Siri za Mashirika & Arifa za SMS',
      p3Body:
        'Mashirika huweka idadi ya washiriki na vigezo bila kutoa mawasiliano yao, na wanafunzi wanaostahili hupokea arifa za SMS au barua pepe hata bila Gmail.',
      p4Num: '04',
      p4Title: 'Ujuzi wa Kidijitali & Usalama Dhidi ya Utapeli',
      p4Body:
        'Masomo mepesi ya kidijitali yanawaweka vijana tayari huku mazoezi ya kuzuia utapeli yakilinda wanafunzi na mashirika.',
      ctaTitle: 'Tumia Kakuma Bridge Sasa',
      ctaDesc:
        'Kagua fursa zilizothibitishwa, ingia kwa simu au barua pepe, au chapisha nafasi za siri za shirika.',
      ctaOpportunities: 'Kagua Fursa Zilizothibitishwa',
      ctaStudent: 'Fungua Lango la Mhitimu',
      ctaPartner: 'Fungua Lango la Shirika',
    },
    mentorsPage: {
      kicker: 'Mtandao wa Ushauri wa Bure Uliothibitishwa · Kakuma, Kalobeyei & Wahitimu',
      title: 'Washauri Wamethibitishwa Wasiotoza Fedha Kabisa',
      subtitle:
        'Ungana na wakufunzi 16 waliohakikiwa, wataalamu wa teknolojia, walimu wa ufundi, na wahitimu wakimbizi wanaowaongoza wahitimu wa Kidato cha Nne kufanikiwa katika enzi ya leo.',
      statVerifiedCount: 'Washauri Wamethibitishwa',
      statFeeLabel: 'Sera ya Bure Kabisa',
      statFeeValue: 'KSH 0',
      statRequestsLabel: 'Maombi Yako ya Bure',
      antiScamTitle: 'Kanuni ya Kuzuia Utapeli: Mshauri Halisi Hatombi Pesa',
      antiScamDesc:
        'Kila mshauri hapa amethibitishwa kupitia vituo vilivyosajiliwa kambini, vyuo vya ufundi, au mitandao rasmi ya wahitimu. Mtu yeyote anayedai M-Pesa, muda wa maongezi, au pesa ya usajili ni tapeli—kataa mara moja.',
      antiScamLink: 'Kagua Mwongozo wa Usalama',
      searchPlaceholder: 'Tafuta jina la mshauri, shirika, ujuzi, au mada...',
      locationAll: 'Kanda Zote',
      locationKakuma: 'Kakuma 1–4',
      locationKalobeyei: 'Kalobeyei',
      locationOnline: 'Mtandaoni / Wahitimu',
      trackAll: 'Taaluma Zote',
      verifiedTag: 'Imethibitishwa · Bure',
      zeroFeeBadge: 'KSH 0 · Hakuna Ada',
      experienceSuffix: 'miaka ya uzoefu',
      languagesLabel: 'Lugha',
      availabilityLabel: 'Vipindi vya Bure',
      verificationCheckLabel: 'Uthibitisho',
      verifyPortalLink: 'Tovuti rasmi ya mshirika',
      requestBtn: 'Omba Ushauri wa Bure',
      requestedBtn: 'Ombi la Bure Limetumwa',
      emptyTitle: 'Hakuna washauri wanaolingana na chaguo hili',
      emptyDesc: 'Jaribu kufuta utafutaji au chagua Taaluma Zote kuona washauri wote 16.',
      resetFilters: 'Onyesha Washauri Wote',
      myRequestsTitle: 'Maombi Yako ya Ushauri wa Bure',
      myRequestsClear: 'Futa Historia',
      modalTitlePrefix: 'Omba Kipindi cha Bure na',
      modalSubtitle: 'Daima KSH 0. Ombi lako linahifadhiwa kwa ulinzi kamili dhidi ya utapeli.',
      modalTopicLabel: 'Unahitaji mwongozo katika nini?',
      modalTopics: [
        'Kuchagua kozi ya daraja (bridging) au ufundi baada ya KCSE',
        'Kufanikiwa katika enzi ya leo ya teknolojia, AI na kazi mtandaoni',
        'Maandalizi ya nyaraka za ufadhili wa masomo',
        'Kujenga kujiamini na kuepuka dawa za kulevya',
      ],
      modalChannelLabel: 'Njia ya Bure Unayopendelea',
      modalChannels: ['Kukutana Kituoni Kambini', 'Simu / SMS ya Bure', 'Barua Pepe Rasmi'],
      modalContactLabel: 'Jina Lako na Namba ya Simu',
      modalContactPlaceholder: 'mf. Samuel Gatluak · 0712 345 678',
      modalMessageLabel: 'Swali Lako au Lengo la Taaluma',
      modalMessagePlaceholder:
        'Shiriki daraja lako la KCSE, ndoto yako ya taaluma, au changamoto ili mshauri ajiandae vyema...',
      modalPledge:
        'Naelewa kuwa washauri wa Kakuma Bridge HAWAOMBI kamwe M-Pesa, vocha, wala malipo yoyote.',
      modalCancel: 'Ghairi',
      modalSubmit: 'Tuma Ombi la Bure',
      errContact: 'Tafadhali weka jina lako na namba ya simu ili dawati likufikie.',
      errMessage: 'Tafadhali andika swali fupi au lengo (angalau herufi 10).',
      errPledge: 'Tafadhali thibitisha ahadi ya bure (KSH 0) kabla ya kutuma.',
      requestSentBanner: 'Ombi lako la ushauri wa bure limehifadhiwa salama (KSH 0).',
    },
    domains: {
      categories: {
        'Bridging Course': 'Kozi ya Daraja (Bridging)',
        'Vocational Training': 'Mafunzo ya Ufundi',
        'Scholarship Track': 'Ufadhili wa Masomo',
        'Digital Apprenticeship': 'Uanagenzi wa Kidijitali',
        'University Degree': 'Shahada ya Chuo Kikuu',
        'TVET & Vocational': 'TVET & Ufundi Stadi',
      },
      tracks: {
        'Software & Digital Work': 'Teknolojia & Kazi za Kidijitali',
        'Renewable Energy & Trades': 'Nishati ya Jua & Ufundi',
        'Healthcare & Community': 'Afya & Huduma za Jamii',
        'Business & Entrepreneurship': 'Biashara & Ujasiriamali',
        'Education & Languages': 'Elimu & Lugha',
        'All Tracks': 'Taaluma Zote',
      },
      statuses: {
        submitted: 'imetumwa',
        shortlisted: 'kwenye mchujo',
        accepted: 'imekubaliwa',
        waitlisted: 'orodha ya kusubiri',
        sent: 'IMETUMWA',
        read: 'IMESOMWA',
        applied: 'IMEOMBWA',
      },
      channels: {
        SMS: 'SMS',
        Email: 'Barua Pepe',
        Both: 'Zote Mbili',
      },
      kcseBands: {
        'University & Full Scholarship Band': 'Ngazi ya Chuo Kikuu & Ufadhili Kamili',
        'University & Degree Band': 'Ngazi ya Chuo Kikuu & Shahada',
        'Diploma & Scholarship Prep Band': 'Ngazi ya Diploma & Maandalizi ya Ufadhili',
        'University Minimum / Diploma Band': 'Kiwango cha Chuo Kikuu / Diploma',
        'Diploma & Technical Bridging Band': 'Ngazi ya Diploma & Ufundi',
        'Diploma Bridging & Trades Band': 'Ngazi ya Daraja la Diploma & Biashara',
        'Certificate & Craft Bridging Band': 'Ngazi ya Cheti & Ufundi',
        'Vocational & Artisan Bridging Band': 'Ngazi ya Mafunzo ya Ufundi & Fundi',
        'Foundation Skills & Apprenticeship Band': 'Ngazi ya Msingi & Uanagenzi',
        'Foundation Skills & Guided Bridging Band': 'Ngazi ya Msingi & Mwongozo wa Daraja',
      },
    },
  },
  ar: {
    brand: 'جسر كاكوما',
    nav: {
      opportunities: 'الفرص المعتمدة',
      mentors: 'المرشدون',
      pathways: 'المسارات',
      digitalSkills: 'المهارات الرقمية',
      safetyGuide: 'السلامة الرقمية',
      partnerPortal: 'بوابة الشركاء',
      about: 'عن المنصة',
      signIn: 'تسجيل الدخول',
      signOut: 'تسجيل الخروج',
    },
    langBar: {
      label: 'اللغة',
      english: 'English',
      kiswahili: 'Kiswahili',
      arabic: 'العربية',
    },
    toolbar: {
      home: 'الرئيسية',
      signedInAs: 'تم الدخول باسم',
      accreditedOpportunities: 'الفرص المعتمدة',
      mentors: 'المرشدون الموثوقون',
      graduateView: 'واجهة الخريج',
      organizationView: 'واجهة المنظمة',
      digitalSkills: 'المهارات الرقمية',
      safetyGuide: 'دليل السلامة',
      about: 'عن المنصة',
    },
    footer: {
      tagline: 'جسر كاكوما · دعم خريجي الصف الرابع الثانوي في كاكوما 1–4 وكالوبيي',
      home: 'الرئيسية والرسالة',
      about: 'قصة المنصة',
      mentors: 'المرشدون الموثوقون',
      digitalSkills: 'المهارات الرقمية',
      antiScamGuide: 'دليل الحماية من الاحتيال',
      partnerPortal: 'بوابة المنظمات',
    },
    landing: {
      kicker: 'مخيم كاكوما للاجئين · شبكة مسارات ما بعد الثانوية',
      headline: 'كل خريج من المرحلة الثانوية يستحق خطوة حقيقية قادمة',
      subtitle:
        'سواء كانت نتيجتك في شهادة KCSE بدرجة A أو D-، يطابق جسر كاكوما درجتك وحلمك المهني والوثائق المتوفرة لديك مع الدورات التأهيلية والتدريب المهني والمنح الدراسية الموثوقة—مع الحفاظ على سرية هوية المنظمات الشريكة حتى مرحلة الترشيح.',
      ctaOpportunities: 'تحقق من الفرص المؤهلة',
      ctaGraduateOpen: 'فتح بوابة الخريج',
      ctaGraduateSignIn: 'دخول الخريج (البريد أو الهاتف)',
      ctaPartnerOpen: 'فتح بوابة الشركاء',
      ctaPartnerSignIn: 'بوابة المنظمات',
      footnote:
        'مجاني لجميع خريجي كاكوما وكالوبيي · الدخول عبر غوغل أو رقم الهاتف (دون الحاجة لبريد إلكتروني) · بدون أي رسوم تقديم',
      heroFallbackTitle: 'مركز كاكوما للتعلم المجتمعي',
      heroFallbackSub: 'مسارات منظمة لخريجي KCSE في كاكوما 1–4 وكالوبيي',
      kpis: {
        gradesTitle: 'الدرجات المشمولة في KCSE',
        gradesVal: 'من A إلى E',
        gradesDesc: 'لا يُترك أي خريج بلا مسار—الدرجات الدنيا ترتبط مباشرة بالتأهيل والحرف المهنية.',
        docsTitle: 'مطابقة تراعي الوثائق',
        docsVal: '3 مستويات',
        docsDesc: 'تصفية الخيارات حسب كشف KCSE أو بطاقة اللاجئ أو وثيقة السفر.',
        privacyTitle: 'خصوصية المنظمات',
        privacyVal: 'سرية 100%',
        privacyDesc: 'تبقى أسماء الشركاء وأرقام المنسقين محجوبة عن الإزعاج حتى القبول المبدئي.',
        alertsTitle: 'قنوات التنبيه',
        alertsVal: 'SMS والبريد',
        alertsDesc: 'تصل التنبيهات للخريجين حتى على الهواتف البسيطة فور توفر مقاعد مناسبة.',
      },
      pillars: {
        p1Kicker: '01. مطابقة سرية للشركاء',
        p1Title: 'المنظمات تحدد المقاعد والشروط بدل النماذج المتكررة',
        p1Desc:
          'بدلاً من نشر روابط واتساب متكررة وفرز المتقدمين غير المؤهلين، يحدد الشركاء عدد المقاعد والدرجة المطلوبة والوثائق مع بقاء هويتهم سرية.',
        p1Action: 'فتح بوابة الشركاء',
        p2Kicker: '02. مهارات رقمية عملية',
        p2Title: 'ابنِ جاهزيتك أثناء انتظار المقاعد',
        p2Desc:
          'أربع وحدات تعليمية تغطي حفظ الوثائق، كتابة البريد الرسمي، الجداول الحسابية، وإدارة المحافظ المالية الرقمية لفتح فرص أعلى.',
        p2Action: 'ابدأ وحدات التعلم',
        p3Kicker: '03. الأمان من الاحتيال',
        p3Title: 'حماية الخريجين والمنظمات من النصب',
        p3Desc:
          'تدريبات تفاعلية وفاحص رسائل فوري لمساعدة الطلاب على كشف رسوم المنح الوهمية وحماية المنظمات من انتحال الهوية.',
        p3Action: 'فتح دليل السلامة',
      },
      missionVision: {
        missionLabel: 'رسالتنا',
        missionStatement:
          'ربط كل خريج من المرحلة الثانوية بخطوة مستقبلية موثوقة—دون إهمال الدرجات الدنيا ودون كشف هوية المنظمات الشريكة.',
        missionDetail:
          'بعد صدور نتائج KCSE، يفقد العديد من شباب كاكوما وكالوبيي الأمل بسبب الفراغ أو تعاطي المخدرات أو تغيير أحلامهم المهنية قسراً حين تتطلب المنح التنافسية وثائق سفر ودرجات عليا. يحوّل جسر كاكوما الإعلانات المبعثرة إلى مطابقة سرية وتنبيهات SMS ومهارات رقمية وحماية من الاحتيال.',
        commitments: {
          c1Title: 'شمول جميع الدرجات (A–E)',
          c1Desc:
            'يرتبط خريجو درجات D و E مباشرة بالتدريب المهني والطاقة الشمسية ومسارات التأهيل.',
          c2Title: 'سرية كاملة للشركاء',
          c2Desc:
            'تحدد المنظمات مقاعدها وشروطها مرة واحدة وتبقى محمية من الإزعاج حتى مرحلة الترشيح.',
          c3Title: 'مجاني ويعتمد على الهاتف أولاً',
          c3Desc:
            'بلا أي رسوم تقديم وبخيار الدخول عبر SMS حتى لا يُستثنى من لا يملكون بريداً إلكترونياً.',
        },
        visionLabel: 'رؤيتنا',
        visionStatement:
          'مجتمع مكتفٍ ذاتياً في كاكوما وكالوبيي لا تضيع فيه موهبة أي خريج بسبب نقص الوثائق أو انخفاض الدرجة أو الاحتيال.',
        visionDetail:
          'بناء جسر شفاف وموثوق من مقاعد الدراسة الثانوية إلى الجامعات المعتمدة وورش التدريب المهني والعمل الرقمي الآمن.',
        horizonItems: {
          h1Num: '01',
          h1Text: 'مطابقة مباشرة مع مسارات ما بعد الثانوية خلال 30 يوماً من إعلان النتائج',
          h2Num: '02',
          h2Text: 'فرز ذكي يراعي كشف KCSE وبطاقة اللاجئ ووثائق السفر',
          h3Num: '03',
          h3Text: 'شباب محصنون ضد الاحتيال ومنظمات محلية ودولية في شبكة موثوقة واحدة',
        },
        ctaPrimary: 'استكشف الفرص المعتمدة',
      },
    },
    signIn: {
      titlePrefix: 'تسجيل الدخول إلى',
      graduatePortal: 'بوابة مسارات الخريجين',
      partnerPortal: 'بوابة المنظمات الشريكة',
      subtitleBoth:
        'استخدم غوغل إذا كان لديك بريد إلكتروني، أو سجّل الدخول برقم هاتفك واسمك إذا لم يكن لديك بريد إلكتروني.',
      subtitleOrg:
        'تتطلب المنظمات الشريكة تسجيل الدخول عبر بريد غوغل الموثق لحماية بيانات المنسقين.',
      tabGoogle: 'الدخول بالبريد (غوغل)',
      tabNoEmail: 'لا تملك بريداً؟ استخدم الهاتف',
      btnGoogle: 'المتابعة عبر غوغل',
      noGmailHint: 'لا تملك حساب Gmail؟ اختر "لا تملك بريداً؟ استخدم الهاتف" أعلاه.',
      fullNameLabel: 'الاسم الكامل للطالب',
      fullNamePlaceholder: 'مثال: أمينة حسن',
      phoneLabel: 'رقم الجوال (لتنبيهات SMS)',
      campSectionLabel: 'قطاع المخيم',
      kcseGradeLabel: 'معدل شهادة KCSE',
      btnContinueNoEmail: 'المتابعة بدون بريد إلكتروني',
      creatingSession: 'جارٍ إنشاء جلسة الهاتف...',
      noEmailNote:
        'يُضبط ملفك تلقائياً على تنبيهات SMS حتى لا تحتاج إلى بريد إلكتروني لمعرفة أهليتك.',
      errName: 'يرجى إدخال اسمك الكامل.',
      errPhone: 'يرجى إدخال رقم هاتف صحيح لتنبيهات SMS (مثال: +254712345678).',
      subtitleOrgBoth:
        'سجّل الدخول بحساب جوجل الخاص بمنظمتك للمزامنة السحابية الموثقة، أو استخدم دخول المنسق إذا لم يكن لديك حساب Gmail.',
      tabOrgGoogle: 'دخول جوجل (مزامنة سحابية)',
      tabOrgAccess: 'بدون Gmail؟ دخول المنسق',
      orgNoGmailHint:
        'منسق بدون حساب Gmail؟ اختر "بدون Gmail؟ دخول المنسق" أعلاه.',
      orgNameLabel: 'اسم المنظمة (يبقى سرياً)',
      orgNamePlaceholder: 'مثال: مبادرة شباب توركانا للطاقة الشمسية',
      coordNameLabel: 'الاسم الكامل للمنسق',
      coordNamePlaceholder: 'مثال: صموئيل لوبيوك',
      coordContactLabel: 'هاتف المنسق أو البريد الوظيفي',
      coordContactPlaceholder: 'مثال: +254720000199 أو desk@ngo.org',
      coordZoneLabel: 'موقع المكتب في المخيم',
      btnOrgContinue: 'الدخول إلى بوابة الشركاء',
      creatingOrgSession: 'جارٍ فتح جلسة الشريك...',
      orgLocalNote:
        'تبقى بيانات المنظمة سرية تماماً ولا تظهر للطلاب. يمكنك ربط حساب جوجل في أي وقت من داخل البوابة.',
      errOrgName: 'يرجى إدخال اسم المنظمة.',
      errCoordName: 'يرجى إدخال الاسم الكامل للمنسق.',
      errCoordContact: 'يرجى إدخال رقم هاتف أو بريد وظيفي صحيح للمنسق.',
    },
    accredited: {
      kicker: 'الدليل الموثق · فرص حقيقية ومعتمدة لخريجي كاكوما وكينيا',
      title: 'تحقق من أهليتك في الفرص الحقيقية المعتمدة',
      subtitle:
        'كل برنامج أدناه تشرف عليه جهة إنسانية أو جامعة أو هيئة تدريب وطنية معترف بها. اضبط درجتك ووثائقك أدناه لمعرفة المسارات المؤهل لها اليوم.',
      matchesFound: 'فرص معتمدة مطابقة',
      gradeLabel: 'درجتك في KCSE',
      careerLabel: 'الاهتمام المهني',
      haveRefugeeId: 'أملك بطاقة لاجئ / إثبات تسجيل',
      haveTravelDoc: 'أملك جواز سفر / وثيقة سفر',
      modulesDone: 'الوحدات الرقمية المنجزة',
      boostReadiness: 'ارفع جاهزيتك',
      filterAll: 'كل البرامج',
      filterEligible: 'المؤهل لها الآن',
      eligibleTag: 'مؤهل',
      reviewTag: 'راجع الشروط',
      baseKcse: 'الحد الأدنى KCSE:',
      ageLabel: 'العمر:',
      gradeNuance: 'تفاصيل الدرجة',
      requiredDocs: 'الوثائق المطلوبة',
      safeVerify: 'التحقق الآمن والتقديم',
      hideReq: 'إخفاء المتطلبات',
      showReq: 'الوثائق وطريقة التقديم',
      officialPage: 'الصفحة الرسمية للبرنامج',
    },
    student: {
      calloutTitlePrefix: 'أنت مؤهل حالياً لـ',
      calloutOf: 'من أصل',
      calloutTitleSuffix: 'منح وشهادات جامعية ومسارات تدريب مهني موثقة',
      calloutDesc:
        'يشمل منح DAFI من المفوضية، برنامج WUSC، مؤسسة ماستركارد، كيبلر/SNHU، دون بوسكو كاكوما، ليرنينغ لاينز، وخدمة اللاجئين اليسوعية.',
      inspectAccredited: 'فحص الفرص المعتمدة',
      kpiGradeTitle: 'درجة KCSE في الملف',
      setupNeeded: 'يتطلب إعداداً',
      completeProfileBelow: 'أكمل ملفك أدناه',
      kpiEligibleTitle: 'البرامج المؤهل لها الآن',
      matchedOutOf: 'مطابقة من أصل',
      openBlindCohorts: 'برامج سرية متاحة',
      kpiAlertsTitle: 'تنبيهات الأهلية',
      sentVia: 'تُرسل عبر',
      kpiSkillsTitle: 'المهارات الرقمية المنجزة',
      openLearningHub: 'فتح مركز التعلم',
      profileTitle: 'ملف الخريج الخاص بك',
      profileDesc:
        'يبقى اسمك وهاتفك وبريدك في سرية تامة. لا ترى المنظمات سوى الدرجة والوثائق بشكل مجهول حتى تتقدم بطلبك.',
      fullName: 'الاسم الكامل',
      campSection: 'قطاع المخيم',
      kcseMeanGrade: 'معدل KCSE',
      careerDream: 'المسار المهني المنشود',
      smsPhone: 'رقم الهاتف (SMS)',
      alertPref: 'تفضيل التنبيهات',
      prefSmsOnly: 'رسائل SMS فقط (بدون بريد)',
      prefBoth: 'SMS والبريد الإلكتروني معاً',
      prefEmailOnly: 'البريد الإلكتروني فقط',
      emailLabel: 'البريد الإلكتروني (اختياري لمستخدمي SMS فقط)',
      emailPlaceholder: 'اختياري — اتركه فارغاً إذا كنت تستخدم SMS فقط',
      docsAvailable: 'الوثائق المتوفرة لديك حالياً',
      docKcseSlip: 'كشف درجات KCSE / شهادة المغادرة المدرسية',
      docRefugeeId: 'بطاقة اللاجئ / Alien Card',
      docTravelDoc: 'جواز سفر أو وثيقة سفر معتمدة',
      savingMatching: 'جارٍ الحفظ والمطابقة...',
      saveProfileBtn: 'حفظ الملف ومطابقة المسارات',
      alertsTitle: 'تنبيهات الأهلية التلقائية (SMS والبريد)',
      alertsDesc:
        'عندما يطابق برنامج سري درجتك ووثائقك، يصل تنبيه فوري إلى هاتفك وبريدك.',
      checkNewAlerts: 'فحص التنبيهات الجديدة',
      noAlertsTitle: 'لا توجد تنبيهات أهلية بعد',
      noAlertsDesc:
        'احفظ ملفك على الجانب الآخر لتلقي تنبيهات SMS والبريد فور توفر برامج مناسبة.',
      toLabel: 'إلى:',
      smsFrom: 'رسالة SMS من: KAKUMABRIDGE',
      charsLabel: 'حرف · تنبيه مجاني موثق',
      subjectLabel: 'الموضوع:',
      orgShielded: 'هوية المنظمة محمية',
      appliedBadge: 'تم التقديم',
      applyNow: 'قدّم الآن',
      catalogTitle: 'مسارات التأهيل والتدريب والمنح المطابقة',
      catalogDesc:
        'تبقى أسماء المنظمات وبيانات موظفيها سرية. قدّم بملف موثق واحد.',
      filterAllOpen: 'الكل المتاح',
      filterEligibleNow: 'المؤهل لها الآن',
      filterNoTravelDoc: 'لا تتطلب وثيقة سفر',
      noMatchTitle: 'لا توجد برامج تطابق هذا الفلتر حالياً',
      noMatchDesc: 'اختر "الكل المتاح" أو افتح بوابة الشركاء لتحميل برامج تجريبية.',
      weeksLabel: 'أسابيع',
      anonPartner: 'شريك سري',
      eligibleLabel: 'مؤهل',
      actionNeededLabel: 'يتطلب إجراءً',
      minKcse: 'الحد الأدنى KCSE:',
      seatsOpen: 'المقاعد:',
      travelDocRequired: 'تتطلب وثيقة سفر',
      noTravelDocNeeded: 'لا تتطلب وثيقة سفر',
      skillsLabel: 'المهارات:',
      modulesSuffix: '+ وحدات',
      motivationLabel: 'رسالة دافع قصيرة (تُشارك دون كشف بيانات المنظمة)',
      cancel: 'إلغاء',
      submitting: 'جارٍ الإرسال...',
      confirmApp: 'تأكيد التقديم',
      blindVerified: 'قائمة سرية موثقة',
      appSubmitted: 'تم إرسال الطلب',
      saveProfileToApply: 'احفظ ملفك أعلاه للتقديم',
      applyToCohort: 'التقديم للدفعة',
      criteriaNotMet: 'الشروط غير مكتملة',
      myAppsTitle: 'طلباتي المقدمة',
      noAppsText: 'لم تقدم على أي برنامج بعد.',
      colRef: 'المرجع',
      colTitle: 'اسم البرنامج',
      colChannel: 'قناة التنبيه',
      colStatus: 'الحالة',
    },
    org: {
      kpiPrivacyTitle: 'حماية الهوية',
      kpiPrivacyVal: 'خاص وسري',
      kpiPrivacyDesc: 'يرى الطلاب رموزاً مرجعية مجهولة فقط',
      kpiPublishedTitle: 'البرامج المنشورة',
      kpiPublishedDesc: 'قوائم مطابقة سرية نشطة',
      kpiSeatsTitle: 'المقاعد المشغولة',
      kpiSeatsDesc: 'عبر جميع الحصص المستهدفة',
      kpiAppsTitle: 'الطلبات الواردة',
      kpiAppsDesc: 'تم فرزها تلقائياً حسب شروطك',
      identityTitle: 'الهوية السرية للمنظمة الشريكة',
      identityDesc: 'محفوظة في تخزين خاص ولا تظهر أبداً للطلاب.',
      orgNameLabel: 'اسم المنظمة (سري)',
      coordNameLabel: 'اسم المنسق',
      coordZoneLabel: 'موقع المكتب في المخيم',
      coordEmailLabel: 'بريد المنسق',
      coordPhoneLabel: 'هاتف المنسق',
      savingOrg: 'جارٍ حفظ ملف المنظمة...',
      updateOrgBtn: 'تحديث الملف السري للمنظمة',
      registerOrgBtn: 'تسجيل الملف السري للمنظمة',
      demoPrompt:
        'هل تستعد لعرض سريع؟ حمّل 3 برامج نموذجية واقعية لكاكوما تحت حسابك.',
      loadingSamples: 'جارٍ تحميل البرامج النموذجية...',
      loadSamplesBtn: 'تحميل برامج نموذجية لكاكوما',
      publishTitle: 'نشر دفعة سرية وشروط الأهلية',
      publishDesc:
        'حدد عدد المقاعد المطلوبة والحد الأدنى للدرجة والوثائق. يتم إشعار المؤهلين تلقائياً دون نشر بيانات التواصل الخاصة بكم.',
      progTitleLabel: 'عنوان البرنامج',
      progTitlePlaceholder: 'مثال: تأهيل تركيب أنظمة الطاقة الشمسية',
      categoryLabel: 'الفئة',
      participantsNeeded: 'عدد المشاركين المطلوب',
      minKcseGrade: 'الحد الأدنى لدرجة KCSE',
      digitalModules: 'الوحدات الرقمية',
      durationWeeks: 'المدة (أسابيع)',
      targetCareerTrack: 'المسار المهني المستهدف',
      allCareerTracks: 'جميع المسارات المهنية',
      alertDispatchChannel: 'قناة إرسال التنبيه',
      scopeLabel: 'وصف البرنامج والمخرجات (تجنب كتابة اسم المنظمة)',
      scopePlaceholder: 'اشرح المنهج والشهادة والجدول الزمني دون ذكر اسم منظمتك...',
      reqRefugeeId: 'يتطلب بطاقة لاجئ / Alien Card',
      reqTravelDoc: 'يتطلب جواز سفر / وثيقة سفر',
      publishing: 'جارٍ نشر البرنامج السري...',
      publishBtn: 'نشر برنامج سري',
      matcherTitle: 'مطابق المرشحين السري ومرسل التنبيهات',
      matcherDesc:
        'اختر برنامجاً لعرض الخريجين المؤهلين بشكل مجهول وإرسال تنبيهات SMS/البريد بنقرة واحدة.',
      noProgramsMatcher: 'انشر برنامجاً أعلاه لعرض المرشحين المطابقين.',
      matchedCandidates: 'المرشحون المطابقون (مجهولو الهوية):',
      sendAlertsBtn: 'إرسال تنبيهات الأهلية',
      noMatchedStudents: 'لا توجد ملفات طلاب تطابق شروط هذا البرنامج حالياً.',
      colAlias: 'رمز المرشح',
      colZone: 'القطاع',
      colKcse: 'KCSE',
      colDream: 'الطموح المهني',
      colDocs: 'الوثائق',
      colModules: 'الوحدات',
      queueTitle: 'فرز المتقدمين وإدارة المقاعد',
      noAppsYet: 'لم ترد طلبات طلاب لبرامجكم بعد.',
      colCohortRef: 'المرجع',
      colCandidate: 'المرشح',
      colKcseSkills: 'الدرجة والمهارات',
      colMotivation: 'رسالة الدافع',
      colDecision: 'القرار',
      finalized: 'مكتمل',
      shortlist: 'ترشيح مبدئي',
      acceptSeat: 'قبول المقعد',
      waitlist: 'قائمة الانتظار',
      sessionTitle: 'تسجيل دخول المنظمة الشريكة',
      sessionCloudBadge: 'حساب جوجل موثق',
      sessionLocalBadge: 'جلسة منسق محلية',
      sessionCloudDesc: 'مسجل الدخول باسم',
      sessionLocalDesc:
        'الجلسة المحلية نشطة في هذا المتصفح. سجل الدخول بجوجل في أي وقت للمزامنة السحابية.',
      switchGoogleBtn: 'تسجيل الدخول / تبديل حساب جوجل',
      signOutPortalBtn: 'تسجيل الخروج من بوابة الشركاء',
    },
    skills: {
      kicker: 'مركز المهارات الرقمية · منهج خفيف الاستهلاك',
      title: 'مهارات رقمية عملية تفتح فرص التدريب المهني وبرامج التأهيل',
      desc: 'أكمل وحدات قصيرة مصممة لخريجي الثانوية في كاكوما. كل وحدة تنجزها تعزز جاهزية ملفك وتؤهلك لمسارات تقنية وعمل عن بُعد.',
      modulesCompleted: 'الوحدات المنجزة:',
      signInToSave: 'سجل الدخول لحفظ التقدم',
      minLabel: 'دقيقة',
      completedLabel: 'مكتمل',
      readyLabel: 'جاهز',
      modulePrefix: 'الوحدة',
      minutesWord: 'دقيقة',
      inProgressLabel: 'قيد التقدم',
      fieldTipPrefix: 'نصيحة عملية:',
      quizTitle: 'اختبار إتقان سريع',
      quizDesc: 'أجب عن جميع الأسئلة بشكل صحيح لإتمام هذه الوحدة.',
      savingProgress: 'جارٍ حفظ التقدم...',
      reverifyMastery: 'إعادة التحقق',
      completeAndSave: 'إتمام الوحدة والحفظ',
      msgUnanswered: 'يرجى اختيار إجابة لكل سؤال قبل الإرسال.',
      msgReviewPrefix: 'مراجعة مطلوبة:',
      msgPassSignIn: 'جميع الإجابات صحيحة! سجل الدخول كخريج لحفظ هذه الوحدة في ملفك.',
      msgPassSaved: 'تم اجتياز الوحدة وحفظها في ملفك. تم تحديث نتائج أهليتك.',
    },
    safety: {
      kicker: 'أكاديمية السلامة الرقمية ومكافحة الاحتيال · للطلاب والمنظمات',
      title: 'اكتشف المنح الوهمية وفخاخ رسوم M-Pesa وروابط سرقة الوثائق',
      desc: 'يستهدف المحتالون خريجي الثانوية ومنسقي المنظمات في كاكوما. استخدم هذا الدليل لفحص رسائل SMS وواتساب المشبوهة قبل مشاركة أي بطاقة لاجئ أو بيانات متقدمين.',
      ruleGradTitle: 'قاعدة للخريجين',
      ruleGradBody:
        'البرامج والمنح الحقيقية لا تطلب أبداً رسوم تسجيل عبر M-Pesa ولا تطلب صور بطاقة اللاجئ عبر محادثات واتساب عشوائية.',
      ruleOrgTitle: 'قاعدة للمنظمات',
      ruleOrgBody:
        'حافظ على سرية أرقام المنسقين عبر المطابقة السرية ولا تصدّر قوائم هواتف الطلاب إلى عناوين Gmail أو Yahoo غير موثقة.',
      inspectorTitle: 'فاحص الرسائل والروابط المشبوهة',
      inspectorDesc:
        'الصق أي رسالة SMS أو واتساب أو رابط منحة أدناه للتحقق من علامات الاحتيال الشائعة.',
      tryExampleBtn: 'تجربة رسالة احتيال نموذجية',
      messageLabel: 'نص الرسالة أو الرابط',
      messagePlaceholder: 'الصق رسالة واتساب أو SMS أو بريد مشبوه هنا...',
      diagnosticResult: 'نتيجة الفحص',
      nextStepPrefix: 'الخطوة التالية:',
      drillTitle: 'تدريب كشف الاحتيال',
      drillDesc:
        'تدرّب على تصنيف رسائل SMS وواتساب والبريد الحقيقية والمزيفة التي تستهدف الطلاب والمنظمات.',
      filterAllCases: 'كل الحالات',
      filterStudents: 'للطلاب',
      filterOrgs: 'للمنظمات',
      scenarioSuffix: 'حالة',
      btnReportScam: 'إبلاغ كاحتيال',
      btnMarkSafe: 'تصنيف كمؤتمن',
      correctPrefix: 'صحيح:',
      reviewPrefix: 'مراجعة:',
      isScamText: 'هذه محاولة احتيال',
      isSafeText: 'هذه رسالة موثوقة',
      signalsPrefix: 'المؤشرات:',
      allVerifiedTitle: 'حالات السلامة الرقمية تم التحقق منها',
      safetySavedDesc: 'تم حفظ شارة السلامة الرقمية في ملفك.',
      safetySavePromptDesc: 'احفظ شهادة السلامة الرقمية في ملفك.',
      savingBtn: 'جارٍ الحفظ...',
      saveSafetyBtn: 'حفظ شهادة السلامة',
      riskHigh: 'خطورة عالية',
      riskCaution: 'حذر',
      riskSafe: 'آمن على الأرجح',
    },
    about: {
      kicker: 'عن جسر كاكوما · قصة المؤسس وهدف المنصة',
      title: 'لماذا أنشأت جسر كاكوما لخريجي المرحلة الثانوية في المخيم',
      lead:
        'في كل عام بعد صدور نتائج شهادة KCSE في مخيم كاكوما للاجئين، يصطدم الشباب الطموح بجدار صامت—ليس لنقص قدراتهم، بل لغياب جسر واضح يربطهم بالفرص المناسبة.',
      portraitCaptionName: 'آموس واني',
      portraitCaptionRole: 'المؤسس والمطور · مخيم كاكوما للاجئين',
      portraitAlt: 'صورة آموس واني، مؤسس جسر كاكوما',
      storyHeading: 'التحدي الحقيقي الذي شهدته في مجتمعنا',
      storyP1:
        'بعد إنهاء الصف الرابع الثانوي في كاكوما، لا يعرف كثير من الخريجين خطوتهم التالية. وغالباً ما يفقد أصحاب الدرجات المنخفضة الأمل فينجرف بعضهم نحو المخدرات أو الجريمة لغياب مسار تأهيلي سريع يحتضنهم.',
      storyP2:
        'وحتى أصحاب الدرجات الجيدة والعالية يواجهون عقبات قاسية؛ فبعضهم يضطر لتغيير حلمه المهني إلى تخصص لم يختره، وآخرون يتعثرون في المنح التنافسية بسبب نقص وثائق السفر أو بطاقات اللاجئين، فينتهي بهم المطاف في أعمال يومية مؤقتة.',
      storyP3:
        'في المقابل، ترهق المنظمات التي تقدم الدورات التأهيلية والمهنية من تكرار نشر استمارات التقديم وفرز غير المؤهلين يدوياً، بينما يستغل المحتالون هذه الفوضى لسرقة رسوم M-Pesa ووثائق الطلاب.',
      quoteText:
        'لا ينبغي أبداً أن تنهي درجة شهادة الثانوية أو غياب وثيقة سفر مستقبل أي طالب. عندما نربط الشباب بشكل سري وموثوق بالشركاء المعتمدين—دون تعريض المنظمات للإزعاج أو الطلاب للاحتيال—يحصل كل خريج في كاكوما على فرصة عادلة للمضي قدماً.',
      quoteAuthor: 'آموس واني',
      quoteRole: 'مؤسس منصة جسر كاكوما · مخيم كاكوما للاجئين',
      problemsHeading: 'أربع مشكلات يعالجها جسر كاكوما بشكل متكامل',
      problemsDesc:
        'بدلاً من الروابط المبعثرة والنماذج المرهقة، يخدم نظام موثوق واحد الخريجين والمنظمات الشريكة معاً.',
      p1Num: '01',
      p1Title: 'عدم ترك أي خريج بلا مسار (من A إلى E)',
      p1Body:
        'يربط خريجي الدرجات الدنيا مباشرة بالمهن ودورات التأهيل، بينما يوجّه المتفوقين إلى المنح والمسارات الجامعية.',
      p2Num: '02',
      p2Title: 'مطابقة تراعي الوثائق المتوفرة',
      p2Body:
        'يفحص كشف KCSE وبطاقة اللاجئ ووثيقة السفر مسبقاً ليتقدم الطالب للفرص التي تنطبق شروطها عليه فعلياً.',
      p3Num: '03',
      p3Title: 'حصص سرية للمنظمات وتنبيهات SMS',
      p3Body:
        'تحدد المنظمات عدد المقاعد والشروط دون كشف بيانات موظفيها، ويصلك التنبيه عبر SMS أو البريد حتى دون امتلاك بريد إلكتروني.',
      p4Num: '04',
      p4Title: 'مهارات رقمية وحماية من الاحتيال',
      p4Body:
        'دروس رقمية خفيفة ترفع جاهزية الشباب، مع تدريبات وفاحص رسائل يحمي الطلاب والمنظمات من النصب الإلكتروني.',
      ctaTitle: 'جرّب منصة جسر كاكوما الآن',
      ctaDesc:
        'استعرض الفرص المعتمدة، سجّل الدخول بالهاتف أو البريد، أو انشر برنامجاً سرياً لمنظمتك.',
      ctaOpportunities: 'استكشف الفرص المعتمدة',
      ctaStudent: 'فتح بوابة الخريج',
      ctaPartner: 'فتح بوابة الشركاء',
    },
    mentorsPage: {
      kicker: 'شبكة الإرشاد المجانية المعتمدة · كاكوما وكالوبيي والخريجون',
      title: 'مرشدون موثوقون لا يطلبون المال من الطلاب أبداً',
      subtitle:
        'تواصل مع 16 مدرباً وممارساً تقنياً ومعلماً مهنياً وخريجاً لاجئاً معتمداً لمساعدة خريجي المرحلة الثانوية على النجاح في عصر الذكاء الاصطناعي والعمل الرقمي والطاقة المتجددة والمنح.',
      statVerifiedCount: 'مرشدون موثوقون',
      statFeeLabel: 'سياسة مجانية صارمة',
      statFeeValue: 'KSH 0',
      statRequestsLabel: 'طلباتك المجانية',
      antiScamTitle: 'قاعدة الحماية من الاحتيال: المرشد الحقيقي لا يطلب المال أبداً',
      antiScamDesc:
        'تم التحقق من كل مرشد هنا عبر المراكز المسجلة في المخيم أو المعاهد التقنية أو روابط الخريجين الرسمية. إذا طلب أي شخص ينتحل صفة مرشد تحويل M-Pesa أو رصيداً أو رسوم تسجيل، فتوقف فوراً وأبلغ عنه.',
      antiScamLink: 'افتح أكاديمية السلامة',
      searchPlaceholder: 'ابحث باسم المرشد أو المنظمة أو المهارة أو الموضوع...',
      locationAll: 'جميع المناطق',
      locationKakuma: 'كاكوما 1–4',
      locationKalobeyei: 'كالوبيي',
      locationOnline: 'عبر الإنترنت / خريجون',
      trackAll: 'جميع المسارات',
      verifiedTag: 'موثوق ومجاني',
      zeroFeeBadge: 'KSH 0 · بلا رسوم',
      experienceSuffix: 'سنوات خبرة',
      languagesLabel: 'اللغات',
      availabilityLabel: 'الجلسات المجانية',
      verificationCheckLabel: 'طريقة التوثيق',
      verifyPortalLink: 'رابط الشريك الرسمي',
      requestBtn: 'اطلب إرشاداً مجانياً',
      requestedBtn: 'تم إرسال الطلب المجاني',
      emptyTitle: 'لا يوجد مرشدون يطابقون هذا الفلتر حالياً',
      emptyDesc: 'جرّب مسح البحث أو اختيار جميع المسارات لعرض كافة المرشدين الـ 16.',
      resetFilters: 'عرض جميع المرشدين',
      myRequestsTitle: 'طلبات الإرشاد المجاني المرسلة',
      myRequestsClear: 'مسح السجل',
      modalTitlePrefix: 'طلب جلسة مجانية مع',
      modalSubtitle: 'مجاناً دائماً (KSH 0). يتم حفظ طلبك بأمان مع تعهد مكافحة الاحتيال.',
      modalTopicLabel: 'ما المجال الذي تحتاج التوجيه فيه؟',
      modalTopics: [
        'اختيار دورة تأهيلية أو مهنية مناسبة بعد الثانوية',
        'النجاح في عصر التقنية والذكاء الاصطناعي والعمل عن بُعد',
        'مراجعة وثائق المنح الدراسية وخطاب الدافع',
        'تعزيز الثقة بالنفس والابتعاد عن المخدرات',
      ],
      modalChannelLabel: 'طريقة التواصل المجانية المفضلة',
      modalChannels: ['مكتب المركز داخل المخيم', 'مكالمة أو SMS مجانية', 'البريد الإلكتروني الرسمي'],
      modalContactLabel: 'الاسم ورقم الهاتف أو وسيلة التواصل',
      modalContactPlaceholder: 'مثال: صامويل قاتلواك · 0712 345 678',
      modalMessageLabel: 'سؤالك أو هدفك المهني',
      modalMessagePlaceholder:
        'اكتب درجتك في KCSE أو حلمك المهني أو التحدي الذي تواجهه ليستعد المرشد لمساعدتك...',
      modalPledge:
        'أدرك أن المرشدين المعتمدين في جسر كاكوما لا يطلبون أبداً تحويل M-Pesa أو رصيداً أو رسوم تسجيل.',
      modalCancel: 'إلغاء',
      modalSubmit: 'إرسال الطلب المجاني',
      errContact: 'يرجى إدخال اسمك ورقم الهاتف ليتمكن مكتب المرشد من التواصل معك.',
      errMessage: 'يرجى كتابة سؤال أو هدف قصير (10 أحرف على الأقل).',
      errPledge: 'يرجى تأكيد تعهد المجانية ومكافحة الاحتيال قبل الإرسال.',
      requestSentBanner: 'تم تسجيل طلب الإرشاد المجاني بأمان (KSH 0).',
    },
    domains: {
      categories: {
        'Bridging Course': 'دورة تأهيلية (Bridging)',
        'Vocational Training': 'تدريب مهني',
        'Scholarship Track': 'مسار منحة دراسية',
        'Digital Apprenticeship': 'تدريب عملي رقمي',
        'University Degree': 'درجة جامعية',
        'TVET & Vocational': 'التعليم التقني والمهني',
      },
      tracks: {
        'Software & Digital Work': 'البرمجيات والعمل الرقمي',
        'Renewable Energy & Trades': 'الطاقة المتجددة والحرف',
        'Healthcare & Community': 'الرعاية الصحية والمجتمع',
        'Business & Entrepreneurship': 'الأعمال وريادة الأعمال',
        'Education & Languages': 'التعليم واللغات',
        'All Tracks': 'جميع المسارات',
      },
      statuses: {
        submitted: 'تم الإرسال',
        shortlisted: 'في القائمة المختصرة',
        accepted: 'مقبول',
        waitlisted: 'قائمة الانتظار',
        sent: 'مُرسل',
        read: 'مقروء',
        applied: 'تم التقديم',
      },
      channels: {
        SMS: 'SMS',
        Email: 'البريد الإلكتروني',
        Both: 'كلاهما',
      },
      kcseBands: {
        'University & Full Scholarship Band': 'نطاق الجامعة والمنح الكاملة',
        'University & Degree Band': 'نطاق الجامعة والشهادة',
        'Diploma & Scholarship Prep Band': 'نطاق الدبلوم والإعداد للمنح',
        'University Minimum / Diploma Band': 'الحد الأدنى للجامعة / الدبلوم',
        'Diploma & Technical Bridging Band': 'نطاق الدبلوم والتأهيل التقني',
        'Diploma Bridging & Trades Band': 'نطاق تأهيل الدبلوم والحرف',
        'Certificate & Craft Bridging Band': 'نطاق الشهادة والحرف المهنية',
        'Vocational & Artisan Bridging Band': 'نطاق التدريب المهني والحرفي',
        'Foundation Skills & Apprenticeship Band': 'نطاق المهارات الأساسية والتلمذة',
        'Foundation Skills & Guided Bridging Band': 'نطاق المهارات الأساسية والتوجيه',
      },
    },
  },
};

export function useT() {
  return (lang: Language) => TRANSLATIONS[lang];
}
