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
      tagline: 'Kakuma Bridge · Kakuma 1–4 & Kalobeyei',
      home: 'Home',
      about: 'About',
      mentors: 'Mentors',
      digitalSkills: 'Digital Skills',
      antiScamGuide: 'Safety Guide',
      partnerPortal: 'Partner Portal',
    },
    landing: {
      kicker: 'Kakuma Refugee Camp · Post-Secondary Network',
      headline: 'Every Form Four graduate deserves a next step',
      subtitle:
        'From KCSE A to D-, match your grade and documents to verified bridging courses, trades, and scholarships—with partner organizations kept private until shortlisting.',
      ctaOpportunities: 'Check Opportunities',
      ctaGraduateOpen: 'Open Graduate Portal',
      ctaGraduateSignIn: 'Graduate Sign In',
      ctaPartnerOpen: 'Open Partner Portal',
      ctaPartnerSignIn: 'Partner Portal',
      footnote: 'Free for Kakuma & Kalobeyei graduates · Phone or Google sign-in · Zero fees',
      heroFallbackTitle: 'Kakuma Learning Hub',
      heroFallbackSub: 'Pathways for KCSE graduates in Kakuma 1–4 & Kalobeyei',
      kpis: {
        gradesTitle: 'KCSE Grades',
        gradesVal: 'A to E',
        gradesDesc: 'Every grade connects to bridging, trades, or degrees.',
        docsTitle: 'Document Matching',
        docsVal: '3 Tiers',
        docsDesc: 'Filters by KCSE slip, Refugee ID, or Travel Document.',
        privacyTitle: 'Partner Privacy',
        privacyVal: '100% Blind',
        privacyDesc: 'Organization names stay hidden until shortlisting.',
        alertsTitle: 'Alerts',
        alertsVal: 'SMS & Email',
        alertsDesc: 'Instant alerts on basic phones when seats open.',
      },
      pillars: {
        p1Kicker: '01. Blind Matching',
        p1Title: 'Set seat quotas, not public forms',
        p1Desc:
          'Partners define seat counts, KCSE minimums, and document rules privately—no WhatsApp form spam.',
        p1Action: 'Partner Portal',
        p2Kicker: '02. Digital Skills',
        p2Title: 'Build job skills while waiting',
        p2Desc:
          'Four short modules cover file naming, formal emails, spreadsheets, and mobile money ledgers.',
        p2Action: 'Start Modules',
        p3Kicker: '03. Anti-Scam Safety',
        p3Title: 'Spot fraud before sharing documents',
        p3Desc:
          'Interactive drills and a live message checker catch fake M-Pesa fee traps and impersonators.',
        p3Action: 'Safety Guide',
      },
      missionVision: {
        missionLabel: 'Our Mission',
        missionStatement:
          'Connect every Form Four graduate to a verified pathway—without leaving lower grades behind.',
        missionDetail:
          'We replace scattered links with blind matching, SMS alerts, digital skills, and scam protection for Kakuma and Kalobeyei youth.',
        commitments: {
          c1Title: 'All Grades (A–E)',
          c1Desc: 'Lower grades link straight to solar trades, crafts, and bridging.',
          c2Title: 'Blind Privacy',
          c2Desc: 'Partners stay shielded from spam until shortlisting.',
          c3Title: 'Free & Phone-First',
          c3Desc: 'Zero fees with SMS sign-in for students without email.',
        },
        visionLabel: 'Our Vision',
        visionStatement:
          'A self-reliant Kakuma and Kalobeyei where no graduate’s future is lost to missing papers, low grades, or scams.',
        visionDetail:
          'A trusted bridge from Form Four classrooms to accredited degrees, trades, and dignified work.',
        horizonItems: {
          h1Num: '01',
          h1Text: 'Pathway matching within 30 days of KCSE results',
          h2Num: '02',
          h2Text: 'Clear filtering by KCSE slip, Refugee ID, and Travel Doc',
          h3Num: '03',
          h3Text: 'Scam-resilient youth and verified partners in one network',
        },
        ctaPrimary: 'Explore Opportunities',
      },
    },
    signIn: {
      titlePrefix: 'Sign in to',
      graduatePortal: 'Graduate Portal',
      partnerPortal: 'Partner Portal',
      subtitleBoth: 'Sign in with Google, or use your phone number and name.',
      subtitleOrg: 'Partner organizations require verified Google sign-in.',
      tabGoogle: 'Google Sign-In',
      tabNoEmail: 'Phone & Name',
      btnGoogle: 'Continue with Google',
      noGmailHint: 'No Gmail? Switch to "Phone & Name" above.',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'e.g., Amina Hassan',
      phoneLabel: 'Mobile Number (SMS Alerts)',
      campSectionLabel: 'Camp Section',
      kcseGradeLabel: 'KCSE Grade',
      btnContinueNoEmail: 'Continue with Phone',
      creatingSession: 'Starting SMS session...',
      noEmailNote: 'Alerts default to SMS—no email address needed.',
      errName: 'Enter your full name.',
      errPhone: 'Enter a valid mobile number (e.g., +254712345678).',
      subtitleOrgBoth: 'Sign in with Google for cloud sync, or use Coordinator Access.',
      tabOrgGoogle: 'Google (Cloud Sync)',
      tabOrgAccess: 'Coordinator Access',
      orgNoGmailHint: 'No Gmail? Switch to "Coordinator Access" above.',
      orgNameLabel: 'Organization Name (Private)',
      orgNamePlaceholder: 'e.g., Turkana Solar Youth Initiative',
      coordNameLabel: 'Coordinator Name',
      coordNamePlaceholder: 'e.g., Samuel Lopeyok',
      coordContactLabel: 'Coordinator Phone or Email',
      coordContactPlaceholder: 'e.g., +254720000199 or desk@ngo.org',
      coordZoneLabel: 'Office Zone',
      btnOrgContinue: 'Enter Partner Portal',
      creatingOrgSession: 'Starting session...',
      orgLocalNote: 'Organization details stay hidden from students.',
      errOrgName: 'Enter your organization name.',
      errCoordName: 'Enter the coordinator name.',
      errCoordContact: 'Enter a valid coordinator phone or email.',
    },
    accredited: {
      kicker: 'Verified Directory · Kakuma & Kenya Pathways',
      title: 'Accredited scholarships, degrees, and trades',
      subtitle: 'Set your KCSE grade and documents below to see what you qualify for today.',
      matchesFound: 'Eligible Matches',
      gradeLabel: 'KCSE Grade',
      careerLabel: 'Career Track',
      haveRefugeeId: 'Refugee ID',
      haveTravelDoc: 'Travel Doc / Passport',
      modulesDone: 'Digital Modules',
      boostReadiness: 'Add Skills',
      filterAll: 'All',
      filterEligible: 'Eligible Now',
      eligibleTag: 'Eligible',
      reviewTag: 'Check Criteria',
      baseKcse: 'Min KCSE:',
      ageLabel: 'Age:',
      gradeNuance: 'Grade Rule',
      requiredDocs: 'Required Documents',
      safeVerify: 'How to Verify & Apply',
      hideReq: 'Hide Details',
      showReq: 'Documents & Apply',
      officialPage: 'Official Site',
    },
    student: {
      calloutTitlePrefix: 'You qualify for',
      calloutOf: 'of',
      calloutTitleSuffix: 'verified scholarships, degrees & TVET paths',
      calloutDesc: 'UNHCR DAFI, WUSC SRP, Mastercard Foundation, Kepler/SNHU, Don Bosco, Learning Lions & JRS.',
      inspectAccredited: 'View Opportunities',
      kpiGradeTitle: 'KCSE Grade',
      setupNeeded: 'Setup Needed',
      completeProfileBelow: 'Complete profile below',
      kpiEligibleTitle: 'Eligible Cohorts',
      matchedOutOf: 'Out of',
      openBlindCohorts: 'open cohorts',
      kpiAlertsTitle: 'Alerts',
      sentVia: 'Via',
      kpiSkillsTitle: 'Digital Skills',
      openLearningHub: 'Learning Hub',
      profileTitle: 'Graduate Profile',
      profileDesc: 'Your contact info stays private. Partners only see your grade and document readiness.',
      fullName: 'Full Name',
      campSection: 'Camp Section',
      kcseMeanGrade: 'KCSE Grade',
      careerDream: 'Career Track',
      smsPhone: 'SMS Phone',
      alertPref: 'Alert Preference',
      prefSmsOnly: 'SMS Only (No Email)',
      prefBoth: 'SMS & Email',
      prefEmailOnly: 'Email Only',
      emailLabel: 'Email (Optional)',
      emailPlaceholder: 'Optional for SMS-only users',
      docsAvailable: 'Available Documents',
      docKcseSlip: 'KCSE Slip / Leaving Certificate',
      docRefugeeId: 'Refugee ID / Alien Card',
      docTravelDoc: 'Passport / Travel Document',
      savingMatching: 'Saving...',
      saveProfileBtn: 'Save & Match Pathways',
      alertsTitle: 'Eligibility Alerts',
      alertsDesc: 'Matching programs send alerts straight to your phone or inbox.',
      checkNewAlerts: 'Check Alerts',
      noAlertsTitle: 'No alerts yet',
      noAlertsDesc: 'Save your profile to receive automatic SMS and Email match alerts.',
      toLabel: 'To:',
      smsFrom: 'FROM: KAKUMABRIDGE',
      charsLabel: 'chars · Zero fees',
      subjectLabel: 'Subject:',
      orgShielded: 'Partner identity hidden',
      appliedBadge: 'Applied',
      applyNow: 'Apply Now',
      catalogTitle: 'Matched Cohorts & Scholarships',
      catalogDesc: 'Partner identities stay confidential. Apply with one profile.',
      filterAllOpen: 'All Open',
      filterEligibleNow: 'Eligible Now',
      filterNoTravelDoc: 'No Travel Doc Needed',
      noMatchTitle: 'No matching programs yet',
      noMatchDesc: 'Switch to "All Open" or publish cohorts in the Partner Portal.',
      weeksLabel: 'weeks',
      anonPartner: 'Anonymous Partner',
      eligibleLabel: 'Eligible',
      actionNeededLabel: 'Check Criteria',
      minKcse: 'Min KCSE:',
      seatsOpen: 'Seats:',
      travelDocRequired: 'Travel Doc Required',
      noTravelDocNeeded: 'No Travel Doc Needed',
      skillsLabel: 'Skills:',
      modulesSuffix: '+ modules',
      motivationLabel: 'Short Motivation Note',
      cancel: 'Cancel',
      submitting: 'Submitting...',
      confirmApp: 'Confirm Application',
      blindVerified: 'Blind-verified',
      appSubmitted: 'Submitted',
      saveProfileToApply: 'Save profile to apply',
      applyToCohort: 'Apply',
      criteriaNotMet: 'Criteria Not Met',
      myAppsTitle: 'My Applications',
      noAppsText: 'No applications submitted yet.',
      colRef: 'Ref',
      colTitle: 'Program',
      colChannel: 'Channel',
      colStatus: 'Status',
    },
    org: {
      kpiPrivacyTitle: 'Privacy',
      kpiPrivacyVal: 'Private',
      kpiPrivacyDesc: 'Students see reference codes only',
      kpiPublishedTitle: 'Published Cohorts',
      kpiPublishedDesc: 'Active blind listings',
      kpiSeatsTitle: 'Seats Filled',
      kpiSeatsDesc: 'Across your quotas',
      kpiAppsTitle: 'Applications',
      kpiAppsDesc: 'Pre-screened candidates',
      identityTitle: 'Partner Identity (Private)',
      identityDesc: 'Stored privately. Never shown on student feeds.',
      orgNameLabel: 'Organization Name',
      coordNameLabel: 'Coordinator Name',
      coordZoneLabel: 'Office Zone',
      coordEmailLabel: 'Coordinator Email',
      coordPhoneLabel: 'Coordinator Phone',
      savingOrg: 'Saving...',
      updateOrgBtn: 'Update Partner Profile',
      registerOrgBtn: 'Save Partner Profile',
      demoPrompt: 'Need test data? Load 3 sample Kakuma cohorts.',
      loadingSamples: 'Loading...',
      loadSamplesBtn: 'Load Sample Programs',
      publishTitle: 'Publish Blind Cohort',
      publishDesc: 'Set seats, minimum KCSE grade, and document rules without exposing contacts.',
      progTitleLabel: 'Program Title',
      progTitlePlaceholder: 'e.g., Solar Microgrid Bridging',
      categoryLabel: 'Category',
      participantsNeeded: 'Seats Needed',
      minKcseGrade: 'Min KCSE Grade',
      digitalModules: 'Digital Modules',
      durationWeeks: 'Weeks',
      targetCareerTrack: 'Career Track',
      allCareerTracks: 'All Tracks',
      alertDispatchChannel: 'Alert Channel',
      scopeLabel: 'Program Scope (Omit organization name)',
      scopePlaceholder: 'Describe curriculum and schedule without naming your organization...',
      reqRefugeeId: 'Requires Refugee ID',
      reqTravelDoc: 'Requires Travel Doc / Passport',
      publishing: 'Publishing...',
      publishBtn: 'Publish Cohort',
      matcherTitle: 'Candidate Matcher & Alerts',
      matcherDesc: 'Pick a program to view anonymized matches and dispatch SMS/Email alerts.',
      noProgramsMatcher: 'Publish or load a program above to see matched candidates.',
      matchedCandidates: 'Matched Candidates:',
      sendAlertsBtn: 'Send Alerts',
      noMatchedStudents: 'No student profiles match this program yet.',
      colAlias: 'Alias',
      colZone: 'Zone',
      colKcse: 'KCSE',
      colDream: 'Track',
      colDocs: 'Docs',
      colModules: 'Modules',
      queueTitle: 'Applicant Screening',
      noAppsYet: 'No applications received yet.',
      colCohortRef: 'Ref',
      colCandidate: 'Candidate',
      colKcseSkills: 'KCSE & Skills',
      colMotivation: 'Motivation',
      colDecision: 'Decision',
      finalized: 'Finalized',
      shortlist: 'Shortlist',
      acceptSeat: 'Accept',
      waitlist: 'Waitlist',
      sessionTitle: 'Partner Session',
      sessionCloudBadge: 'Verified Google Account',
      sessionLocalBadge: 'Local Session',
      sessionCloudDesc: 'Signed in as',
      sessionLocalDesc: 'Saved in browser. Connect Google anytime for cloud sync.',
      switchGoogleBtn: 'Switch Google Account',
      signOutPortalBtn: 'Sign Out',
    },
    skills: {
      kicker: 'Digital Skills · Low-Bandwidth',
      title: 'Practical digital skills for work and bridging',
      desc: 'Finish short modules to strengthen your profile and unlock technical cohorts.',
      modulesCompleted: 'Completed:',
      signInToSave: 'Sign in to save',
      minLabel: 'min',
      completedLabel: 'Done',
      readyLabel: 'Ready',
      modulePrefix: 'Module',
      minutesWord: 'min',
      inProgressLabel: 'In Progress',
      fieldTipPrefix: 'Tip:',
      quizTitle: 'Quick Check',
      quizDesc: 'Answer all questions correctly to complete this module.',
      savingProgress: 'Saving...',
      reverifyMastery: 'Re-verify',
      completeAndSave: 'Complete & Save',
      msgUnanswered: 'Answer every question before submitting.',
      msgReviewPrefix: 'Check:',
      msgPassSignIn: 'All correct! Sign in as a Graduate to save progress.',
      msgPassSaved: 'Module saved. Your eligibility matches are updated.',
    },
    safety: {
      kicker: 'Digital Safety & Anti-Scam Academy',
      title: 'Spot fake scholarships, M-Pesa traps, and phishing links',
      desc: 'Inspect suspicious messages and practice spotting fraud before sharing any ID or phone list.',
      ruleGradTitle: 'For Graduates',
      ruleGradBody: 'Real scholarships NEVER charge M-Pesa fees or ask for ID photos via WhatsApp.',
      ruleOrgTitle: 'For Organizations',
      ruleOrgBody: 'Keep staff numbers private and never export student lists to personal Gmail accounts.',
      inspectorTitle: 'Message & Link Inspector',
      inspectorDesc: 'Paste any SMS, WhatsApp forward, or link to scan for scam signals.',
      tryExampleBtn: 'Try Scam Example',
      messageLabel: 'Message or Link',
      messagePlaceholder: 'Paste a suspicious SMS, WhatsApp, or email here...',
      diagnosticResult: 'Scan Result',
      nextStepPrefix: 'Next Step:',
      drillTitle: 'Scam Spotter Drill',
      drillDesc: 'Practice identifying scam vs. real messages.',
      filterAllCases: 'All',
      filterStudents: 'Students',
      filterOrgs: 'Organizations',
      scenarioSuffix: 'Case',
      btnReportScam: 'Report Scam',
      btnMarkSafe: 'Legitimate',
      correctPrefix: 'Correct:',
      reviewPrefix: 'Review:',
      isScamText: 'Scam Attempt',
      isSafeText: 'Legitimate',
      signalsPrefix: 'Signals:',
      allVerifiedTitle: 'safety cases completed',
      safetySavedDesc: 'Digital Safety badge saved to your profile.',
      safetySavePromptDesc: 'Save your Digital Safety badge to your profile.',
      savingBtn: 'Saving...',
      saveSafetyBtn: 'Save Safety Badge',
      riskHigh: 'High Risk',
      riskCaution: 'Caution',
      riskSafe: 'Likely Safe',
    },
    about: {
      kicker: 'About Kakuma Bridge',
      title: 'Why I built Kakuma Bridge',
      lead: 'After KCSE results arrive in Kakuma, youth face an abrupt wall—not from lack of talent, but from a broken post-secondary path.',
      portraitCaptionName: 'Amos Wani',
      portraitCaptionRole: 'Founder · Kakuma Refugee Camp',
      portraitAlt: 'Portrait of Amos Wani, Founder of Kakuma Bridge',
      storyHeading: 'The Challenge in Our Community',
      storyP1:
        'Without clear post-KCSE guidance, graduates with lower grades often lose hope and risk drifting into idleness, drugs, or crime.',
      storyP2:
        'Even top scorers struggle—forced into unrelated courses or blocked from scholarships by missing passports or refugee IDs.',
      storyP3:
        'Meanwhile, organizations burn out sorting WhatsApp forms while scammers target students with fake M-Pesa fees.',
      quoteText:
        'A Form Four grade or missing travel document should never end a young person’s future. Blind matching gives every Kakuma graduate a safe next step.',
      quoteAuthor: 'Amos Wani',
      quoteRole: 'Founder, Kakuma Bridge · Kakuma',
      problemsHeading: 'Four Problems We Solve',
      problemsDesc: 'One quiet system serving both graduates and partner organizations.',
      p1Num: '01',
      p1Title: 'All Grades Included (A–E)',
      p1Body: 'Links lower grades to trades and bridging, and high scorers to scholarships.',
      p2Num: '02',
      p2Title: 'Document-Aware Filtering',
      p2Body: 'Checks KCSE slips, Refugee IDs, and Travel Docs upfront.',
      p3Num: '03',
      p3Title: 'Blind Quotas & SMS Alerts',
      p3Body: 'Protects staff contacts while alerting eligible students via SMS or email.',
      p4Num: '04',
      p4Title: 'Digital Skills & Anti-Scam Safety',
      p4Body: 'Low-bandwidth lessons and scam drills keep students prepared and safe.',
      ctaTitle: 'Explore Kakuma Bridge',
      ctaDesc: 'Check eligible pathways, sign in by phone or email, or post a blind cohort.',
      ctaOpportunities: 'View Opportunities',
      ctaStudent: 'Graduate Portal',
      ctaPartner: 'Partner Portal',
    },
    mentorsPage: {
      kicker: 'Zero-Fee Mentorship · Kakuma, Kalobeyei & Alumni',
      title: 'Verified Mentors — Never Pay a Fee',
      subtitle:
        '16 vetted educators, tech practitioners, trades masters, and alumni helping Form Four graduates thrive today—strictly at KSH 0.',
      statVerifiedCount: 'Verified Mentors',
      statFeeLabel: 'Fee Policy',
      statFeeValue: 'KSH 0',
      statRequestsLabel: 'Your Requests',
      antiScamTitle: 'Zero-Fee Rule: Real Mentors Never Ask for Money',
      antiScamDesc:
        'Every mentor is verified through camp hubs, technical institutes, or alumni groups. Reject anyone asking for M-Pesa or airtime.',
      antiScamLink: 'Safety Academy',
      searchPlaceholder: 'Search name, organization, or skill...',
      locationAll: 'All Zones',
      locationKakuma: 'Kakuma 1–4',
      locationKalobeyei: 'Kalobeyei',
      locationOnline: 'Online / Alumni',
      trackAll: 'All Tracks',
      verifiedTag: 'Verified · Free',
      zeroFeeBadge: 'KSH 0 · Free',
      experienceSuffix: 'yrs exp',
      languagesLabel: 'Languages',
      availabilityLabel: 'Sessions',
      verificationCheckLabel: 'Verified via',
      verifyPortalLink: 'Partner site',
      requestBtn: 'Request Free Session',
      requestedBtn: 'Request Sent',
      emptyTitle: 'No mentors match this filter',
      emptyDesc: 'Clear your search or choose All Tracks to view all 16 mentors.',
      resetFilters: 'Show All',
      myRequestsTitle: 'Your Free Mentorship Requests',
      myRequestsClear: 'Clear',
      modalTitlePrefix: 'Free Session with',
      modalSubtitle: 'Always KSH 0 with anti-scam protection.',
      modalTopicLabel: 'Topic',
      modalTopics: [
        'Choosing a bridging or trade course',
        'Digital, AI & remote work skills',
        'Scholarship documents & essays',
        'Confidence & staying drug-free',
      ],
      modalChannelLabel: 'Preferred Contact',
      modalChannels: ['Camp Hub Desk', 'Free SMS Callback', 'Official Email'],
      modalContactLabel: 'Your Name & Phone',
      modalContactPlaceholder: 'e.g. Samuel Gatluak · 0712 345 678',
      modalMessageLabel: 'Your Question or Goal',
      modalMessagePlaceholder: 'Share your KCSE grade and goal...',
      modalPledge: 'I know verified mentors NEVER ask for M-Pesa, airtime, or fees.',
      modalCancel: 'Cancel',
      modalSubmit: 'Send Free Request',
      errContact: 'Enter your name and phone.',
      errMessage: 'Write a short question (min 10 chars).',
      errPledge: 'Confirm the zero-fee pledge first.',
      requestSentBanner: 'Free request saved (KSH 0).',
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
      tagline: 'Kakuma Bridge · Kakuma 1–4 na Kalobeyei',
      home: 'Nyumbani',
      about: 'Kuhusu',
      mentors: 'Washauri',
      digitalSkills: 'Ujuzi wa Kidijitali',
      antiScamGuide: 'Usalama',
      partnerPortal: 'Wadau',
    },
    landing: {
      kicker: 'Kambi ya Kakuma · Mtandao wa Wahitimu',
      headline: 'Kila mhitimu wa Kidato cha Nne anastahili hatua inayofuata',
      subtitle:
        'Kutoka daraja la A hadi D-, unganisha alama na hati zako na kozi za daraja, ufundi, na ufadhili—mashirika yakibaki siri hadi mchujo.',
      ctaOpportunities: 'Angalia Fursa',
      ctaGraduateOpen: 'Lango la Mhitimu',
      ctaGraduateSignIn: 'Ingia Mhitimu',
      ctaPartnerOpen: 'Lango la Wadau',
      ctaPartnerSignIn: 'Wadau',
      footnote: 'Bure kwa wahitimu wa Kakuma & Kalobeyei · Ingia kwa simu au Google · Hakuna ada',
      heroFallbackTitle: 'Kituo cha Mafunzo Kakuma',
      heroFallbackSub: 'Njia za wahitimu wa KCSE Kakuma 1–4 na Kalobeyei',
      kpis: {
        gradesTitle: 'Madaraja ya KCSE',
        gradesVal: 'A hadi E',
        gradesDesc: 'Kila daraja linaunganishwa na ufundi, daraja, au shahada.',
        docsTitle: 'Hati Zinazolingana',
        docsVal: 'Ngazi 3',
        docsDesc: 'Inachuja kwa cheti cha KCSE, Kitambulisho cha Mkimbizi, au Pasipoti.',
        privacyTitle: 'Faragha ya Wadau',
        privacyVal: 'Siri 100%',
        privacyDesc: 'Majina ya mashirika hufichwa hadi hatua ya mchujo.',
        alertsTitle: 'Arifa',
        alertsVal: 'SMS & Barua Pepe',
        alertsDesc: 'Arifa za haraka kwenye simu za kawaida nafasi zinapofunguliwa.',
      },
      pillars: {
        p1Kicker: '01. Ulinganishaji wa Siri',
        p1Title: 'Weka idadi ya nafasi, si fomu za wazi',
        p1Desc: 'Mashirika huweka vigezo na idadi kwa siri—bila usumbufu wa fomu za WhatsApp.',
        p1Action: 'Lango la Wadau',
        p2Kicker: '02. Ujuzi wa Kidijitali',
        p2Title: 'Jenga ujuzi unaposubiri nafasi',
        p2Desc: 'Moduli nne fupi za faili, barua pepe rasmi, majedwali, na daftari la fedha.',
        p2Action: 'Anza Moduli',
        p3Kicker: '03. Usalama Mtandaoni',
        p3Title: 'Gundua utapeli kabla ya kutuma hati',
        p3Desc: 'Mazoezi na kikagua ujumbe hunasa utapeli wa ada za M-Pesa na waigaji.',
        p3Action: 'Mwongozo wa Usalama',
      },
      missionVision: {
        missionLabel: 'Dhamira Yetu',
        missionStatement:
          'Kumunganisha kila mhitimu wa Kidato cha Nne na njia halisi—bila kuacha madaraja ya chini nyuma.',
        missionDetail:
          'Tunabadilisha viungo vilivyotawanyika kuwa ulinganishaji wa siri, arifa za SMS, ujuzi wa kidijitali, na ulinzi dhidi ya utapeli.',
        commitments: {
          c1Title: 'Madaraja Yote (A–E)',
          c1Desc: 'Madaraja ya chini yanaunganishwa na ufundi wa sola, kazi za mikono, na kozi za daraja.',
          c2Title: 'Faragha ya Siri',
          c2Desc: 'Mashirika hulindwa dhidi ya usumbufu hadi hatua ya mchujo.',
          c3Title: 'Bure & Simu Kwanza',
          c3Desc: 'Hakuna ada na kuingia kwa SMS kwa wanafunzi wasio na barua pepe.',
        },
        visionLabel: 'Maono Yetu',
        visionStatement:
          'Jamii ya Kakuma na Kalobeyei inayojitegemea ambapo kipaji hakipotei kwa kukosa hati, alama za chini, au utapeli.',
        visionDetail:
          'Daraja la kuaminika kutoka Kidato cha Nne hadi vyuo vikuu, karakana za ufundi, na kazi salama.',
        horizonItems: {
          h1Num: '01',
          h1Text: 'Ulinganishaji ndani ya siku 30 baada ya matokeo ya KCSE',
          h2Num: '02',
          h2Text: 'Uchujaji kwa cheti cha KCSE, Kitambulisho cha Mkimbizi, na Pasipoti',
          h3Num: '03',
          h3Text: 'Vijana wanaojilinda na wadau waliothibitishwa katika mtandao mmoja',
        },
        ctaPrimary: 'Angalia Fursa',
      },
    },
    signIn: {
      titlePrefix: 'Ingia kwenye',
      graduatePortal: 'Lango la Mhitimu',
      partnerPortal: 'Lango la Wadau',
      subtitleBoth: 'Ingia kwa Google, au tumia namba yako ya simu na jina.',
      subtitleOrg: 'Mashirika yanahitaji kuingia kwa barua pepe ya Google.',
      tabGoogle: 'Ingia kwa Google',
      tabNoEmail: 'Simu & Jina',
      btnGoogle: 'Endelea na Google',
      noGmailHint: 'Huna Gmail? Chagua "Simu & Jina" hapo juu.',
      fullNameLabel: 'Jina Kamili',
      fullNamePlaceholder: 'mf., Amina Hassan',
      phoneLabel: 'Namba ya Simu (SMS)',
      campSectionLabel: 'Sehemu ya Kambi',
      kcseGradeLabel: 'Daraja la KCSE',
      btnContinueNoEmail: 'Endelea kwa Simu',
      creatingSession: 'Inaanza...',
      noEmailNote: 'Arifa hutumwa kwa SMS—huhitaji barua pepe.',
      errName: 'Weka jina lako kamili.',
      errPhone: 'Weka namba sahihi ya simu (mf., +254712345678).',
      subtitleOrgBoth: 'Ingia kwa Google kwa hifadhi ya wingu, au tumia Ufikiaji wa Mratibu.',
      tabOrgGoogle: 'Google (Wingu)',
      tabOrgAccess: 'Ufikiaji wa Mratibu',
      orgNoGmailHint: 'Huna Gmail? Chagua "Ufikiaji wa Mratibu" hapo juu.',
      orgNameLabel: 'Jina la Shirika (Siri)',
      orgNamePlaceholder: 'mf., Turkana Solar Youth Initiative',
      coordNameLabel: 'Jina la Mratibu',
      coordNamePlaceholder: 'mf., Samuel Lopeyok',
      coordContactLabel: 'Simu au Barua Pepe ya Mratibu',
      coordContactPlaceholder: 'mf., +254720000199 au desk@ngo.org',
      coordZoneLabel: 'Ofisi Kambini',
      btnOrgContinue: 'Ingia Lango la Wadau',
      creatingOrgSession: 'Inaanza...',
      orgLocalNote: 'Taarifa za shirika hubaki siri kwa wanafunzi.',
      errOrgName: 'Weka jina la shirika.',
      errCoordName: 'Weka jina la mratibu.',
      errCoordContact: 'Weka simu au barua pepe sahihi ya mratibu.',
    },
    accredited: {
      kicker: 'Orodha Iliyothibitishwa · Kakuma na Kenya',
      title: 'Ufadhili, shahada, na mafunzo ya ufundi yaliyoidhinishwa',
      subtitle: 'Weka daraja lako la KCSE na hati chini kuona unazostahili leo.',
      matchesFound: 'Fursa Zinazofaa',
      gradeLabel: 'Daraja la KCSE',
      careerLabel: 'Taaluma',
      haveRefugeeId: 'Kitambulisho cha Mkimbizi',
      haveTravelDoc: 'Pasipoti / Hati ya Kusafiria',
      modulesDone: 'Moduli za Kidijitali',
      boostReadiness: 'Ongeza Ujuzi',
      filterAll: 'Zote',
      filterEligible: 'Unazostahili Sasa',
      eligibleTag: 'Unastahili',
      reviewTag: 'Kagua Vigezo',
      baseKcse: 'KCSE ya Chini:',
      ageLabel: 'Umri:',
      gradeNuance: 'Kanuni ya Daraja',
      requiredDocs: 'Hati Zinazohitajika',
      safeVerify: 'Jinsi ya Kuthibitisha & Kuomba',
      hideReq: 'Ficha Maelezo',
      showReq: 'Hati & Kuomba',
      officialPage: 'Tovuti Rasmi',
    },
    student: {
      calloutTitlePrefix: 'Unastahili',
      calloutOf: 'kati ya',
      calloutTitleSuffix: 'fursa zilizothibitishwa za ufadhili, shahada na TVET',
      calloutDesc: 'UNHCR DAFI, WUSC SRP, Mastercard Foundation, Kepler/SNHU, Don Bosco, Learning Lions & JRS.',
      inspectAccredited: 'Angalia Fursa',
      kpiGradeTitle: 'Daraja la KCSE',
      setupNeeded: 'Jaza Wasifu',
      completeProfileBelow: 'Kamilisha wasifu chini',
      kpiEligibleTitle: 'Programu Zinazofaa',
      matchedOutOf: 'Kati ya',
      openBlindCohorts: 'zilizo wazi',
      kpiAlertsTitle: 'Arifa',
      sentVia: 'Kwa',
      kpiSkillsTitle: 'Ujuzi wa Kidijitali',
      openLearningHub: 'Kituo cha Mafunzo',
      profileTitle: 'Wasifu wa Mhitimu',
      profileDesc: 'Mawasiliano yako ni siri. Wadau huona daraja na hati zako pekee.',
      fullName: 'Jina Kamili',
      campSection: 'Sehemu ya Kambi',
      kcseMeanGrade: 'Daraja la KCSE',
      careerDream: 'Taaluma',
      smsPhone: 'Namba ya SMS',
      alertPref: 'Njia ya Arifa',
      prefSmsOnly: 'SMS Pekee (Bila Barua Pepe)',
      prefBoth: 'SMS & Barua Pepe',
      prefEmailOnly: 'Barua Pepe Pekee',
      emailLabel: 'Barua Pepe (Hiari)',
      emailPlaceholder: 'Hiari kwa wanaotumia SMS pekee',
      docsAvailable: 'Hati Ulizo Nazo',
      docKcseSlip: 'Matokeo ya KCSE / Leaving Certificate',
      docRefugeeId: 'Kitambulisho cha Mkimbizi / Alien Card',
      docTravelDoc: 'Pasipoti / Hati ya Kusafiria',
      savingMatching: 'Inahifadhi...',
      saveProfileBtn: 'Hifadhi & Tafuta Fursa',
      alertsTitle: 'Arifa za Ustahiki',
      alertsDesc: 'Programu zinazolingana hutuma arifa moja kwa moja kwako.',
      checkNewAlerts: 'Kagua Arifa',
      noAlertsTitle: 'Bado hakuna arifa',
      noAlertsDesc: 'Hifadhi wasifu wako kupokea arifa za SMS na barua pepe.',
      toLabel: 'Kwa:',
      smsFrom: 'KUTOKA: KAKUMABRIDGE',
      charsLabel: 'herufi · Bila ada',
      subjectLabel: 'Mada:',
      orgShielded: 'Utambulisho wa mdau umefichwa',
      appliedBadge: 'Umeomba',
      applyNow: 'Omba Sasa',
      catalogTitle: 'Nafasi na Ufadhili Unaolingana',
      catalogDesc: 'Majina ya mashirika hubaki siri. Omba kwa wasifu mmoja.',
      filterAllOpen: 'Zote Wazi',
      filterEligibleNow: 'Zinazofaa Sasa',
      filterNoTravelDoc: 'Bila Pasipoti',
      noMatchTitle: 'Hakuna programu bado',
      noMatchDesc: 'Chagua "Zote Wazi" au chapisha nafasi kwenye Lango la Wadau.',
      weeksLabel: 'wiki',
      anonPartner: 'Mdau wa Siri',
      eligibleLabel: 'Unastahili',
      actionNeededLabel: 'Kagua Vigezo',
      minKcse: 'KCSE ya Chini:',
      seatsOpen: 'Nafasi:',
      travelDocRequired: 'Pasipoti Inahitajika',
      noTravelDocNeeded: 'Haihitaji Pasipoti',
      skillsLabel: 'Ujuzi:',
      modulesSuffix: '+ moduli',
      motivationLabel: 'Ujumbe Mfupi wa Nia',
      cancel: 'Ghairi',
      submitting: 'Inatuma...',
      confirmApp: 'Thibitisha Maombi',
      blindVerified: 'Imethibitishwa kwa siri',
      appSubmitted: 'Imetumwa',
      saveProfileToApply: 'Hifadhi wasifu kwanza',
      applyToCohort: 'Omba',
      criteriaNotMet: 'Vigezo Havijatimia',
      myAppsTitle: 'Maombi Yangu',
      noAppsText: 'Bado hujatuma maombi.',
      colRef: 'Kumb.',
      colTitle: 'Programu',
      colChannel: 'Njia',
      colStatus: 'Hali',
    },
    org: {
      kpiPrivacyTitle: 'Faragha',
      kpiPrivacyVal: 'Siri',
      kpiPrivacyDesc: 'Wanafunzi huona namba za kumbukumbu tu',
      kpiPublishedTitle: 'Zilizochapishwa',
      kpiPublishedDesc: 'Orodha za siri zinazoendelea',
      kpiSeatsTitle: 'Nafasi Zilizojazwa',
      kpiSeatsDesc: 'Katika nafasi zako',
      kpiAppsTitle: 'Maombi',
      kpiAppsDesc: 'Yaliyochujwa kwa vigezo',
      identityTitle: 'Utambulisho wa Mdau (Siri)',
      identityDesc: 'Unahifadhiwa faraghani. Hauonyeshwi kwa wanafunzi.',
      orgNameLabel: 'Jina la Shirika',
      coordNameLabel: 'Jina la Mratibu',
      coordZoneLabel: 'Ofisi Kambini',
      coordEmailLabel: 'Barua Pepe ya Mratibu',
      coordPhoneLabel: 'Simu ya Mratibu',
      savingOrg: 'Inahifadhi...',
      updateOrgBtn: 'Sasisha Wasifu',
      registerOrgBtn: 'Hifadhi Wasifu',
      demoPrompt: 'Unahitaji data ya majaribio? Pakia programu 3 za mfano.',
      loadingSamples: 'Inapakia...',
      loadSamplesBtn: 'Pakia Programu za Mfano',
      publishTitle: 'Chapisha Programu ya Siri',
      publishDesc: 'Weka nafasi, daraja la KCSE, na hati bila kutoa mawasiliano.',
      progTitleLabel: 'Jina la Programu',
      progTitlePlaceholder: 'mf., Mafunzo ya Umeme wa Jua',
      categoryLabel: 'Kundi',
      participantsNeeded: 'Nafasi',
      minKcseGrade: 'KCSE ya Chini',
      digitalModules: 'Moduli za Kidijitali',
      durationWeeks: 'Wiki',
      targetCareerTrack: 'Taaluma',
      allCareerTracks: 'Taaluma Zote',
      alertDispatchChannel: 'Njia ya Arifa',
      scopeLabel: 'Maelezo ya Programu (Usitaje jina la shirika)',
      scopePlaceholder: 'Elezea mafunzo na ratiba bila kutaja shirika lako...',
      reqRefugeeId: 'Inahitaji Kitambulisho cha Mkimbizi',
      reqTravelDoc: 'Inahitaji Pasipoti / Hati ya Kusafiria',
      publishing: 'Inachapisha...',
      publishBtn: 'Chapisha Programu',
      matcherTitle: 'Kilinganishi cha Wahitimu & Arifa',
      matcherDesc: 'Chagua programu kuona wanaolingana na kutuma arifa za SMS/Barua pepe.',
      noProgramsMatcher: 'Chapisha au pakia programu hapo juu kuona wanaolingana.',
      matchedCandidates: 'Wahitimu Wanaolingana:',
      sendAlertsBtn: 'Tuma Arifa',
      noMatchedStudents: 'Hakuna mwanafunzi anayelingana na programu hii bado.',
      colAlias: 'Namba',
      colZone: 'Sehemu',
      colKcse: 'KCSE',
      colDream: 'Taaluma',
      colDocs: 'Hati',
      colModules: 'Moduli',
      queueTitle: 'Uchambuzi wa Maombi',
      noAppsYet: 'Hakuna maombi yaliyopokelewa bado.',
      colCohortRef: 'Kumb.',
      colCandidate: 'Mhitimu',
      colKcseSkills: 'KCSE & Ujuzi',
      colMotivation: 'Nia',
      colDecision: 'Uamuzi',
      finalized: 'Imekamilika',
      shortlist: 'Mchujo',
      acceptSeat: 'Kubali',
      waitlist: 'Subiri',
      sessionTitle: 'Kipindi cha Mdau',
      sessionCloudBadge: 'Akaunti ya Google',
      sessionLocalBadge: 'Kipindi cha Kifaa',
      sessionCloudDesc: 'Umeingia kama',
      sessionLocalDesc: 'Imehifadhiwa kwenye kivinjari. Unganisha Google kwa wingu.',
      switchGoogleBtn: 'Badilisha Akaunti ya Google',
      signOutPortalBtn: 'Toka',
    },
    skills: {
      kicker: 'Ujuzi wa Kidijitali · Mafunzo Mepesi',
      title: 'Ujuzi wa kidijitali kwa kazi na masomo',
      desc: 'Kamilisha moduli fupi ili kuimarisha wasifu wako na kufungua fursa za kiufundi.',
      modulesCompleted: 'Zilizokamilika:',
      signInToSave: 'Ingia ili kuhifadhi',
      minLabel: 'dak',
      completedLabel: 'Tayari',
      readyLabel: 'Anza',
      modulePrefix: 'Moduli',
      minutesWord: 'dak',
      inProgressLabel: 'Inaendelea',
      fieldTipPrefix: 'Dokezo:',
      quizTitle: 'Jaribio Fupi',
      quizDesc: 'Jibu maswali yote kwa usahihi ili kukamilisha moduli hii.',
      savingProgress: 'Inahifadhi...',
      reverifyMastery: 'Hakiki Tena',
      completeAndSave: 'Kamilisha & Hifadhi',
      msgUnanswered: 'Jibu maswali yote kabla ya kutuma.',
      msgReviewPrefix: 'Kagua:',
      msgPassSignIn: 'Sahihi! Ingia kama Mhitimu ili kuhifadhi maendeleo.',
      msgPassSaved: 'Moduli imehifadhiwa. Fursa zako zimesasishwa.',
    },
    safety: {
      kicker: 'Usalama wa Kidijitali & Kuzuia Utapeli',
      title: 'Tambua ufadhili feki, mitego ya M-Pesa, na viungo hatari',
      desc: 'Kagua ujumbe wa mashaka na ufanye mazoezi ya kugundua utapeli kabla ya kutuma hati.',
      ruleGradTitle: 'Kwa Wahitimu',
      ruleGradBody: 'Ufadhili halisi HAUTOZI ada ya M-Pesa wala kuomba picha za vitambulisho kwenye WhatsApp.',
      ruleOrgTitle: 'Kwa Mashirika',
      ruleOrgBody: 'Linda namba za wahudumu na usitume orodha za wanafunzi kwa anwani za Gmail binafsi.',
      inspectorTitle: 'Kikagua Ujumbe na Viungo',
      inspectorDesc: 'Bandika SMS, WhatsApp, au kiungo ili kukagua dalili za utapeli.',
      tryExampleBtn: 'Jaribu Mfano wa Utapeli',
      messageLabel: 'Ujumbe au Kiungo',
      messagePlaceholder: 'Bandika SMS, WhatsApp, au barua pepe ya mashaka hapa...',
      diagnosticResult: 'Matokeo',
      nextStepPrefix: 'Hatua:',
      drillTitle: 'Zoezi la Kutambua Utapeli',
      drillDesc: 'Tofautisha ujumbe halali dhidi ya utapeli.',
      filterAllCases: 'Zote',
      filterStudents: 'Wanafunzi',
      filterOrgs: 'Mashirika',
      scenarioSuffix: 'Tukio',
      btnReportScam: 'Ripoti Utapeli',
      btnMarkSafe: 'Halali',
      correctPrefix: 'Sahihi:',
      reviewPrefix: 'Kagua:',
      isScamText: 'Jaribio la Utapeli',
      isSafeText: 'Halali',
      signalsPrefix: 'Dalili:',
      allVerifiedTitle: 'matukio ya usalama yamethibitishwa',
      safetySavedDesc: 'Beji ya Usalama imehifadhiwa kwenye wasifu wako.',
      safetySavePromptDesc: 'Hifadhi beji yako ya Usalama kwenye wasifu wako.',
      savingBtn: 'Inahifadhi...',
      saveSafetyBtn: 'Hifadhi Beji ya Usalama',
      riskHigh: 'Hatari Kubwa',
      riskCaution: 'Tahadhari',
      riskSafe: 'Inaonekana Salama',
    },
    about: {
      kicker: 'Kuhusu Kakuma Bridge',
      title: 'Kwa nini nilianzisha Kakuma Bridge',
      lead: 'Baada ya matokeo ya KCSE huko Kakuma, vijana hukutana na ukuta—si kwa kukosa uwezo, bali kwa kukosa njia wazi.',
      portraitCaptionName: 'Amos Wani',
      portraitCaptionRole: 'Mwanzilishi · Kambi ya Kakuma',
      portraitAlt: 'Picha ya Amos Wani, Mwanzilishi wa Kakuma Bridge',
      storyHeading: 'Changamoto Katika Jamii Yetu',
      storyP1:
        'Bila mwongozo baada ya KCSE, wahitimu wenye alama za chini hukata tamaa na huenda wakaingia kwenye dawa za kulevya au uhalifu.',
      storyP2:
        'Hata waliopata alama nzuri hukwama—wakilazimika kubadili ndoto au kukosa ufadhili kwa kukosa pasipoti au kitambulisho cha mkimbizi.',
      storyP3:
        'Wakati huo huo, mashirika huchoka kuchuja fomu za WhatsApp huku matapeli wakiwaibia wanafunzi kwa ada feki za M-Pesa.',
      quoteText:
        'Daraja la Kidato cha Nne au kukosa hati ya kusafiria hakupaswi kumaliza ndoto ya kijana. Ulinganishaji wa siri unampa kila mhitimu Kakuma hatua salama inayofuata.',
      quoteAuthor: 'Amos Wani',
      quoteRole: 'Mwanzilishi, Kakuma Bridge · Kakuma',
      problemsHeading: 'Matatizo Manne Tunayotatua',
      problemsDesc: 'Mfumo mmoja tulivu unaohudumia wahitimu na mashirika washirika.',
      p1Num: '01',
      p1Title: 'Madaraja Yote Yanajumuishwa (A–E)',
      p1Body: 'Huunganisha madaraja ya chini na ufundi na kozi za daraja, na wenye alama za juu na ufadhili.',
      p2Num: '02',
      p2Title: 'Uchujaji kwa Hati Ulizo Nazo',
      p2Body: 'Hukagua cheti cha KCSE, Kitambulisho cha Mkimbizi, na Pasipoti mapema.',
      p3Num: '03',
      p3Title: 'Nafasi za Siri & Arifa za SMS',
      p3Body: 'Hulinda mawasiliano ya wahudumu huku ikitaarifu wanaostahili kwa SMS au barua pepe.',
      p4Num: '04',
      p4Title: 'Ujuzi wa Kidijitali & Usalama',
      p4Body: 'Masomo mepesi na mazoezi ya kuzuia utapeli huweka wanafunzi tayari na salama.',
      ctaTitle: 'Tumia Kakuma Bridge',
      ctaDesc: 'Kagua fursa zinazofaa, ingia kwa simu au barua pepe, au chapisha nafasi ya siri.',
      ctaOpportunities: 'Angalia Fursa',
      ctaStudent: 'Lango la Mhitimu',
      ctaPartner: 'Lango la Wadau',
    },
    mentorsPage: {
      kicker: 'Ushauri wa Bure · Kakuma, Kalobeyei & Wahitimu',
      title: 'Washauri Wamethibitishwa — Usilipe Ada Kamwe',
      subtitle:
        'Wakufunzi 16, wataalamu wa teknolojia, walimu wa ufundi, na wahitimu wanaosaidia wahitimu wa Kidato cha Nne kufanikiwa leo—kwa KSH 0.',
      statVerifiedCount: 'Washauri Wamethibitishwa',
      statFeeLabel: 'Sera ya Ada',
      statFeeValue: 'KSH 0',
      statRequestsLabel: 'Maombi Yako',
      antiScamTitle: 'Kanuni ya Bure: Mshauri Halisi Haombi Pesa',
      antiScamDesc:
        'Kila mshauri amethibitishwa kupitia vituo vya kambi, vyuo vya ufundi, au vikundi vya wahitimu. Mkatae yeyote anayeomba M-Pesa au vocha.',
      antiScamLink: 'Chuo cha Usalama',
      searchPlaceholder: 'Tafuta jina, shirika, au ujuzi...',
      locationAll: 'Kanda Zote',
      locationKakuma: 'Kakuma 1–4',
      locationKalobeyei: 'Kalobeyei',
      locationOnline: 'Mtandaoni / Wahitimu',
      trackAll: 'Taaluma Zote',
      verifiedTag: 'Imethibitishwa · Bure',
      zeroFeeBadge: 'KSH 0 · Bure',
      experienceSuffix: 'miaka uzoefu',
      languagesLabel: 'Lugha',
      availabilityLabel: 'Vipindi',
      verificationCheckLabel: 'Imethibitishwa na',
      verifyPortalLink: 'Tovuti ya mshirika',
      requestBtn: 'Omba Kipindi cha Bure',
      requestedBtn: 'Ombi Limetumwa',
      emptyTitle: 'Hakuna washauri kwa chaguo hili',
      emptyDesc: 'Futa utafutaji au chagua Taaluma Zote kuona washauri wote 16.',
      resetFilters: 'Onyesha Wote',
      myRequestsTitle: 'Maombi Yako ya Ushauri wa Bure',
      myRequestsClear: 'Futa',
      modalTitlePrefix: 'Kipindi cha Bure na',
      modalSubtitle: 'Daima KSH 0 kwa ulinzi dhidi ya utapeli.',
      modalTopicLabel: 'Mada',
      modalTopics: [
        'Kuchagua kozi ya daraja au ufundi',
        'Ujuzi wa kidijitali, AI na kazi mtandaoni',
        'Nyaraka za ufadhili na insha',
        'Kujiamini na kuepuka dawa za kulevya',
      ],
      modalChannelLabel: 'Mawasiliano Unayopendelea',
      modalChannels: ['Dawati la Kambi', 'Simu / SMS ya Bure', 'Barua Pepe Rasmi'],
      modalContactLabel: 'Jina & Simu Yako',
      modalContactPlaceholder: 'mf. Samuel Gatluak · 0712 345 678',
      modalMessageLabel: 'Swali au Lengo Lako',
      modalMessagePlaceholder: 'Andika daraja lako la KCSE na lengo...',
      modalPledge: 'Najua washauri waliothibitishwa HAWAOMBI M-Pesa, vocha, wala ada.',
      modalCancel: 'Ghairi',
      modalSubmit: 'Tuma Ombi la Bure',
      errContact: 'Weka jina na namba yako ya simu.',
      errMessage: 'Andika swali fupi (angalau herufi 10).',
      errPledge: 'Thibitisha ahadi ya bure kwanza.',
      requestSentBanner: 'Ombi la bure limehifadhiwa (KSH 0).',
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
      tagline: 'جسر كاكوما · كاكوما 1–4 وكالوبيي',
      home: 'الرئيسية',
      about: 'عن المنصة',
      mentors: 'المرشدون',
      digitalSkills: 'المهارات الرقمية',
      antiScamGuide: 'دليل السلامة',
      partnerPortal: 'بوابة الشركاء',
    },
    landing: {
      kicker: 'مخيم كاكوما · شبكة مسارات الخريجين',
      headline: 'كل خريج ثانوية يستحق خطوة قادمة واضحة',
      subtitle:
        'من درجة A إلى D-، طابق درجتك ووثائقك مع الدورات التأهيلية والحرف والمنح الموثوقة—مع سرية هوية المنظمات حتى الترشيح.',
      ctaOpportunities: 'استكشف الفرص',
      ctaGraduateOpen: 'بوابة الخريج',
      ctaGraduateSignIn: 'دخول الخريج',
      ctaPartnerOpen: 'بوابة الشركاء',
      ctaPartnerSignIn: 'بوابة الشركاء',
      footnote: 'مجاني لخريجي كاكوما وكالوبيي · الدخول بالهاتف أو غوغل · بدون رسوم',
      heroFallbackTitle: 'مركز كاكوما للتعلم',
      heroFallbackSub: 'مسارات لخريجي KCSE في كاكوما 1–4 وكالوبيي',
      kpis: {
        gradesTitle: 'درجات KCSE',
        gradesVal: 'من A إلى E',
        gradesDesc: 'كل درجة ترتبط بالتأهيل أو الحرف أو الجامعة.',
        docsTitle: 'مطابقة الوثائق',
        docsVal: '3 مستويات',
        docsDesc: 'تصفية حسب كشف KCSE أو بطاقة اللاجئ أو وثيقة السفر.',
        privacyTitle: 'خصوصية الشركاء',
        privacyVal: 'سرية 100%',
        privacyDesc: 'تبقى أسماء المنظمات محجوبة حتى الترشيح.',
        alertsTitle: 'التنبيهات',
        alertsVal: 'SMS والبريد',
        alertsDesc: 'تنبيهات فورية على الهواتف البسيطة عند توفر المقاعد.',
      },
      pillars: {
        p1Kicker: '01. مطابقة سرية',
        p1Title: 'حدد المقاعد والشروط بدل النماذج المتكررة',
        p1Desc: 'تحدد المنظمات المقاعد والدرجة والوثائق بسرية—دون فوضى نماذج واتساب.',
        p1Action: 'بوابة الشركاء',
        p2Kicker: '02. المهارات الرقمية',
        p2Title: 'ابنِ جاهزيتك أثناء الانتظار',
        p2Desc: 'أربع وحدات قصيرة في الملفات والبريد الرسمي والجداول والمحافظ المالية.',
        p2Action: 'ابدأ الوحدات',
        p3Kicker: '03. الأمان من الاحتيال',
        p3Title: 'اكشف النصب قبل مشاركة وثائقك',
        p3Desc: 'تدريبات وفاحص رسائل لكشف فخاخ رسوم M-Pesa ومنتحلي الهوية.',
        p3Action: 'دليل السلامة',
      },
      missionVision: {
        missionLabel: 'رسالتنا',
        missionStatement:
          'ربط كل خريج ثانوية بمسار موثوق—دون إهمال الدرجات الدنيا ودون كشف المنظمات.',
        missionDetail:
          'نستبدل الروابط المبعثرة بمطابقة سرية وتنبيهات SMS ومهارات رقمية وحماية من الاحتيال لشباب كاكوما وكالوبيي.',
        commitments: {
          c1Title: 'جميع الدرجات (A–E)',
          c1Desc: 'الدرجات الدنيا ترتبط مباشرة بالطاقة الشمسية والحرف والتأهيل.',
          c2Title: 'سرية الشركاء',
          c2Desc: 'تبقى المنظمات محمية من الإزعاج حتى مرحلة الترشيح.',
          c3Title: 'مجاني والهاتف أولاً',
          c3Desc: 'بدون رسوم مع تسجيل دخول عبر SMS لمن لا يملك بريداً إلكترونياً.',
        },
        visionLabel: 'رؤيتنا',
        visionStatement:
          'مجتمع مكتفٍ ذاتياً في كاكوما وكالوبيي لا تضيع فيه موهبة خريج بسبب نقص الوثائق أو الدرجة أو الاحتيال.',
        visionDetail:
          'جسر موثوق من الثانوية إلى الجامعات المعتمدة وورش المهن والعمل الآمن.',
        horizonItems: {
          h1Num: '01',
          h1Text: 'مطابقة المسارات خلال 30 يوماً من نتائج KCSE',
          h2Num: '02',
          h2Text: 'فرز واضح حسب كشف KCSE وبطاقة اللاجئ ووثيقة السفر',
          h3Num: '03',
          h3Text: 'شباب محصنون ضد الاحتيال وشركاء موثوقون في شبكة واحدة',
        },
        ctaPrimary: 'استكشف الفرص',
      },
    },
    signIn: {
      titlePrefix: 'تسجيل الدخول إلى',
      graduatePortal: 'بوابة الخريج',
      partnerPortal: 'بوابة الشركاء',
      subtitleBoth: 'سجّل الدخول عبر غوغل، أو برقم هاتفك واسمك.',
      subtitleOrg: 'تتطلب المنظمات الشريكة تسجيل الدخول بحساب غوغل موثق.',
      tabGoogle: 'دخول غوغل',
      tabNoEmail: 'الهاتف والاسم',
      btnGoogle: 'المتابعة عبر غوغل',
      noGmailHint: 'بدون Gmail؟ اختر "الهاتف والاسم" أعلاه.',
      fullNameLabel: 'الاسم الكامل',
      fullNamePlaceholder: 'مثال: أمينة حسن',
      phoneLabel: 'رقم الهاتف (SMS)',
      campSectionLabel: 'قطاع المخيم',
      kcseGradeLabel: 'درجة KCSE',
      btnContinueNoEmail: 'المتابعة بالهاتف',
      creatingSession: 'جارٍ البدء...',
      noEmailNote: 'تصل التنبيهات عبر SMS—لا حاجة لبريد إلكتروني.',
      errName: 'أدخل اسمك الكامل.',
      errPhone: 'أدخل رقم هاتف صحيحاً (مثال: +254712345678).',
      subtitleOrgBoth: 'سجّل عبر غوغل للمزامنة السحابية، أو استخدم دخول المنسق.',
      tabOrgGoogle: 'غوغل (مزامنة سحابية)',
      tabOrgAccess: 'دخول المنسق',
      orgNoGmailHint: 'بدون Gmail؟ اختر "دخول المنسق" أعلاه.',
      orgNameLabel: 'اسم المنظمة (سري)',
      orgNamePlaceholder: 'مثال: مبادرة شباب توركانا للطاقة الشمسية',
      coordNameLabel: 'اسم المنسق',
      coordNamePlaceholder: 'مثال: صموئيل لوبيوك',
      coordContactLabel: 'هاتف أو بريد المنسق',
      coordContactPlaceholder: 'مثال: +254720000199 أو desk@ngo.org',
      coordZoneLabel: 'موقع المكتب',
      btnOrgContinue: 'دخول بوابة الشركاء',
      creatingOrgSession: 'جارٍ البدء...',
      orgLocalNote: 'تبقى بيانات المنظمة مخفية عن الطلاب.',
      errOrgName: 'أدخل اسم المنظمة.',
      errCoordName: 'أدخل اسم المنسق.',
      errCoordContact: 'أدخل هاتفاً أو بريداً صحيحاً للمنسق.',
    },
    accredited: {
      kicker: 'الدليل الموثق · كاكوما وكينيا',
      title: 'المنح والشهادات والتدريب المهني المعتمد',
      subtitle: 'حدّد درجتك في KCSE ووثائقك أدناه لمعرفة ما يناسبك اليوم.',
      matchesFound: 'فرص مطابقة',
      gradeLabel: 'درجة KCSE',
      careerLabel: 'المسار المهني',
      haveRefugeeId: 'بطاقة لاجئ',
      haveTravelDoc: 'جواز / وثيقة سفر',
      modulesDone: 'الوحدات الرقمية',
      boostReadiness: 'أضف مهارات',
      filterAll: 'الكل',
      filterEligible: 'المؤهل لها الآن',
      eligibleTag: 'مؤهل',
      reviewTag: 'راجع الشروط',
      baseKcse: 'أدنى KCSE:',
      ageLabel: 'العمر:',
      gradeNuance: 'قاعدة الدرجة',
      requiredDocs: 'الوثائق المطلوبة',
      safeVerify: 'التحقق والتقديم',
      hideReq: 'إخفاء التفاصيل',
      showReq: 'الوثائق والتقديم',
      officialPage: 'الموقع الرسمي',
    },
    student: {
      calloutTitlePrefix: 'أنت مؤهل لـ',
      calloutOf: 'من',
      calloutTitleSuffix: 'منح وشهادات ومسارات تدريب مهني موثقة',
      calloutDesc: 'UNHCR DAFI، WUSC SRP، مؤسسة ماستركارد، كيبلر/SNHU، دون بوسكو، ليرنينغ لاينز وJRS.',
      inspectAccredited: 'عرض الفرص',
      kpiGradeTitle: 'درجة KCSE',
      setupNeeded: 'أكمل الملف',
      completeProfileBelow: 'أكمل ملفك أدناه',
      kpiEligibleTitle: 'برامج مطابقة',
      matchedOutOf: 'من أصل',
      openBlindCohorts: 'متاحة',
      kpiAlertsTitle: 'التنبيهات',
      sentVia: 'عبر',
      kpiSkillsTitle: 'المهارات الرقمية',
      openLearningHub: 'مركز التعلم',
      profileTitle: 'ملف الخريج',
      profileDesc: 'بيانات التواصل سرية. ترى المنظمات درجتك ووثائقك فقط.',
      fullName: 'الاسم الكامل',
      campSection: 'قطاع المخيم',
      kcseMeanGrade: 'درجة KCSE',
      careerDream: 'المسار المهني',
      smsPhone: 'هاتف SMS',
      alertPref: 'طريقة التنبيه',
      prefSmsOnly: 'SMS فقط (بدون بريد)',
      prefBoth: 'SMS والبريد',
      prefEmailOnly: 'البريد فقط',
      emailLabel: 'البريد الإلكتروني (اختياري)',
      emailPlaceholder: 'اختياري لمستخدمي SMS فقط',
      docsAvailable: 'الوثائق المتوفرة',
      docKcseSlip: 'كشف KCSE / شهادة المدرسة',
      docRefugeeId: 'بطاقة اللاجئ / Alien Card',
      docTravelDoc: 'جواز سفر / وثيقة سفر',
      savingMatching: 'جارٍ الحفظ...',
      saveProfileBtn: 'حفظ ومطابقة المسارات',
      alertsTitle: 'تنبيهات الأهلية',
      alertsDesc: 'ترسل البرامج المطابقة تنبيهات مباشرة إلى هاتفك أو بريدك.',
      checkNewAlerts: 'فحص التنبيهات',
      noAlertsTitle: 'لا توجد تنبيهات بعد',
      noAlertsDesc: 'احفظ ملفك لتلقي تنبيهات SMS والبريد التلقائية.',
      toLabel: 'إلى:',
      smsFrom: 'من: KAKUMABRIDGE',
      charsLabel: 'حرف · بدون رسوم',
      subjectLabel: 'الموضوع:',
      orgShielded: 'هوية الشريك مخفية',
      appliedBadge: 'تم التقديم',
      applyNow: 'قدّم الآن',
      catalogTitle: 'الدفعات والمنح المطابقة',
      catalogDesc: 'هوية الشركاء تبقى سرية. قدّم بملف واحد.',
      filterAllOpen: 'الكل المتاح',
      filterEligibleNow: 'المؤهل لها الآن',
      filterNoTravelDoc: 'لا تتطلب وثيقة سفر',
      noMatchTitle: 'لا توجد برامج مطابقة بعد',
      noMatchDesc: 'اختر "الكل المتاح" أو انشر برنامجاً من بوابة الشركاء.',
      weeksLabel: 'أسابيع',
      anonPartner: 'شريك سري',
      eligibleLabel: 'مؤهل',
      actionNeededLabel: 'راجع الشروط',
      minKcse: 'أدنى KCSE:',
      seatsOpen: 'المقاعد:',
      travelDocRequired: 'تتطلب وثيقة سفر',
      noTravelDocNeeded: 'لا تتطلب وثيقة سفر',
      skillsLabel: 'المهارات:',
      modulesSuffix: '+ وحدات',
      motivationLabel: 'رسالة دافع قصيرة',
      cancel: 'إلغاء',
      submitting: 'جارٍ الإرسال...',
      confirmApp: 'تأكيد التقديم',
      blindVerified: 'موثق بسرية',
      appSubmitted: 'تم الإرسال',
      saveProfileToApply: 'احفظ ملفك للتقديم',
      applyToCohort: 'تقديم',
      criteriaNotMet: 'الشروط غير مكتملة',
      myAppsTitle: 'طلباتي',
      noAppsText: 'لم تقدم على أي برنامج بعد.',
      colRef: 'المرجع',
      colTitle: 'البرنامج',
      colChannel: 'القناة',
      colStatus: 'الحالة',
    },
    org: {
      kpiPrivacyTitle: 'الخصوصية',
      kpiPrivacyVal: 'سري',
      kpiPrivacyDesc: 'يرى الطلاب الرمز المرجعي فقط',
      kpiPublishedTitle: 'البرامج المنشورة',
      kpiPublishedDesc: 'قوائم سرية نشطة',
      kpiSeatsTitle: 'المقاعد المشغولة',
      kpiSeatsDesc: 'ضمن حصصك',
      kpiAppsTitle: 'الطلبات',
      kpiAppsDesc: 'مرشحون مفرزون مسبقاً',
      identityTitle: 'هوية الشريك (سري)',
      identityDesc: 'محفوظة بخصوصية ولا تظهر للطلاب أبداً.',
      orgNameLabel: 'اسم المنظمة',
      coordNameLabel: 'اسم المنسق',
      coordZoneLabel: 'موقع المكتب',
      coordEmailLabel: 'بريد المنسق',
      coordPhoneLabel: 'هاتف المنسق',
      savingOrg: 'جارٍ الحفظ...',
      updateOrgBtn: 'تحديث ملف الشريك',
      registerOrgBtn: 'حفظ ملف الشريك',
      demoPrompt: 'تحتاج بيانات تجربة؟ حمّل 3 برامج نموذجية.',
      loadingSamples: 'جارٍ التحميل...',
      loadSamplesBtn: 'تحميل برامج نموذجية',
      publishTitle: 'نشر دفعة سرية',
      publishDesc: 'حدد المقاعد ودرجة KCSE والوثائق دون كشف بيانات التواصل.',
      progTitleLabel: 'عنوان البرنامج',
      progTitlePlaceholder: 'مثال: تأهيل الطاقة الشمسية',
      categoryLabel: 'الفئة',
      participantsNeeded: 'المقاعد',
      minKcseGrade: 'أدنى KCSE',
      digitalModules: 'الوحدات الرقمية',
      durationWeeks: 'أسابيع',
      targetCareerTrack: 'المسار المهني',
      allCareerTracks: 'كل المسارات',
      alertDispatchChannel: 'قناة التنبيه',
      scopeLabel: 'نطاق البرنامج (دون كتابة اسم المنظمة)',
      scopePlaceholder: 'اشرح المنهج والجدول دون ذكر اسم منظمتك...',
      reqRefugeeId: 'يتطلب بطاقة لاجئ',
      reqTravelDoc: 'يتطلب جواز / وثيقة سفر',
      publishing: 'جارٍ النشر...',
      publishBtn: 'نشر الدفعة',
      matcherTitle: 'مطابق المرشحين والتنبيهات',
      matcherDesc: 'اختر برنامجاً لعرض المطابقين وإرسال تنبيهات SMS/البريد.',
      noProgramsMatcher: 'انشر أو حمّل برنامجاً أعلاه لعرض المرشحين.',
      matchedCandidates: 'المرشحون المطابقون:',
      sendAlertsBtn: 'إرسال التنبيهات',
      noMatchedStudents: 'لا يطابق أي ملف طالب هذا البرنامج حالياً.',
      colAlias: 'الرمز',
      colZone: 'القطاع',
      colKcse: 'KCSE',
      colDream: 'المسار',
      colDocs: 'الوثائق',
      colModules: 'الوحدات',
      queueTitle: 'فرز المتقدمين',
      noAppsYet: 'لم ترد طلبات بعد.',
      colCohortRef: 'المرجع',
      colCandidate: 'المرشح',
      colKcseSkills: 'KCSE والمهارات',
      colMotivation: 'الدافع',
      colDecision: 'القرار',
      finalized: 'مكتمل',
      shortlist: 'ترشيح',
      acceptSeat: 'قبول',
      waitlist: 'انتظار',
      sessionTitle: 'جلسة الشريك',
      sessionCloudBadge: 'حساب غوغل موثق',
      sessionLocalBadge: 'جلسة محلية',
      sessionCloudDesc: 'مسجل باسم',
      sessionLocalDesc: 'محفوظة بالمتصفح. اربط غوغل للمزامنة السحابية.',
      switchGoogleBtn: 'تبديل حساب غوغل',
      signOutPortalBtn: 'خروج',
    },
    skills: {
      kicker: 'المهارات الرقمية · خفيف البيانات',
      title: 'مهارات رقمية عملية للعمل والتأهيل',
      desc: 'أكمل وحدات قصيرة لتقوية ملفك وفتح البرامج التقنية.',
      modulesCompleted: 'المنجز:',
      signInToSave: 'سجّل الدخول للحفظ',
      minLabel: 'دقيقة',
      completedLabel: 'منجز',
      readyLabel: 'جاهز',
      modulePrefix: 'الوحدة',
      minutesWord: 'دقيقة',
      inProgressLabel: 'قيد التقدم',
      fieldTipPrefix: 'نصيحة:',
      quizTitle: 'اختبار سريع',
      quizDesc: 'أجب عن جميع الأسئلة بشكل صحيح لإتمام الوحدة.',
      savingProgress: 'جارٍ الحفظ...',
      reverifyMastery: 'إعادة التحقق',
      completeAndSave: 'إتمام وحفظ',
      msgUnanswered: 'أجب عن كل سؤال قبل الإرسال.',
      msgReviewPrefix: 'تحقق:',
      msgPassSignIn: 'إجابات صحيحة! سجّل الدخول كخريج لحفظ التقدم.',
      msgPassSaved: 'تم الحفظ. تم تحديث البرامج المطابقة لك.',
    },
    safety: {
      kicker: 'أكاديمية السلامة الرقمية ومكافحة الاحتيال',
      title: 'اكشف المنح الوهمية وفخاخ M-Pesa وروابط التصيد',
      desc: 'افحص الرسائل المشبوهة وتدرّب على كشف الاحتيال قبل مشاركة أي وثائق.',
      ruleGradTitle: 'للخريجين',
      ruleGradBody: 'المنح الحقيقية لا تطلب رسوم M-Pesa ولا صور الهوية عبر واتساب أبداً.',
      ruleOrgTitle: 'للمنظمات',
      ruleOrgBody: 'احفظ أرقام المنسقين سرية ولا تصدّر قوائم الطلاب لبريد Gmail شخصي.',
      inspectorTitle: 'فاحص الرسائل والروابط',
      inspectorDesc: 'الصق أي رسالة SMS أو واتساب أو رابط لفحص علامات الاحتيال.',
      tryExampleBtn: 'تجربة مثال احتيال',
      messageLabel: 'الرسالة أو الرابط',
      messagePlaceholder: 'الصق رسالة SMS أو واتساب أو بريد مشبوه هنا...',
      diagnosticResult: 'نتيجة الفحص',
      nextStepPrefix: 'الخطوة التالية:',
      drillTitle: 'تدريب كشف الاحتيال',
      drillDesc: 'تدرّب على تمييز الرسائل الحقيقية من الاحتيال.',
      filterAllCases: 'الكل',
      filterStudents: 'الطلاب',
      filterOrgs: 'المنظمات',
      scenarioSuffix: 'حالة',
      btnReportScam: 'احتيال',
      btnMarkSafe: 'موثوق',
      correctPrefix: 'صحيح:',
      reviewPrefix: 'مراجعة:',
      isScamText: 'محاولة احتيال',
      isSafeText: 'رسالة موثوقة',
      signalsPrefix: 'المؤشرات:',
      allVerifiedTitle: 'حالات السلامة مكتملة',
      safetySavedDesc: 'تم حفظ شارة السلامة في ملفك.',
      safetySavePromptDesc: 'احفظ شارة السلامة في ملفك.',
      savingBtn: 'جارٍ الحفظ...',
      saveSafetyBtn: 'حفظ شارة السلامة',
      riskHigh: 'خطورة عالية',
      riskCaution: 'حذر',
      riskSafe: 'آمن على الأرجح',
    },
    about: {
      kicker: 'عن جسر كاكوما',
      title: 'لماذا أنشأت جسر كاكوما',
      lead: 'بعد صدور نتائج KCSE في كاكوما، يصطدم الشباب بجدار—ليس لنقص الموهبة، بل لانقطاع مسار ما بعد الثانوية.',
      portraitCaptionName: 'آموس واني',
      portraitCaptionRole: 'المؤسس · مخيم كاكوما للاجئين',
      portraitAlt: 'صورة آموس واني، مؤسس جسر كاكوما',
      storyHeading: 'التحدي في مجتمعنا',
      storyP1:
        'بدون توجيه واضح بعد KCSE، يفقد أصحاب الدرجات الدنيا الأمل وقد ينجرفون نحو الفراغ أو المخدرات أو الجريمة.',
      storyP2:
        'حتى المتفوقون يعانون—فيُجبرون على تخصصات غير مرغوبة أو يُحرمون من المنح لنقص جوازات السفر أو بطاقات اللاجئين.',
      storyP3:
        'في الوقت نفسه، ترهق المنظمات من فرز نماذج واتساب بينما يستهدف المحتالون الطلاب برسوم M-Pesa وهمية.',
      quoteText:
        'لا ينبغي أن تنهي درجة الثانوية أو غياب وثيقة سفر مستقبل أي شاب. المطابقة السرية تمنح كل خريج في كاكوما خطوة آمنة تالية.',
      quoteAuthor: 'آموس واني',
      quoteRole: 'مؤسس جسر كاكوما · كاكوما',
      problemsHeading: 'أربع مشكلات نحلها',
      problemsDesc: 'نظام هادئ واحد يخدم الخريجين والمنظمات الشريكة.',
      p1Num: '01',
      p1Title: 'شمول جميع الدرجات (A–E)',
      p1Body: 'يربط الدرجات الدنيا بالمهن والتأهيل، والمتفوقين بالمنح.',
      p2Num: '02',
      p2Title: 'تصفية تراعي الوثائق',
      p2Body: 'يفحص كشف KCSE وبطاقة اللاجئ ووثيقة السفر مسبقاً.',
      p3Num: '03',
      p3Title: 'حصص سرية وتنبيهات SMS',
      p3Body: 'يحمي هوية المنسقين وينبه المؤهلين عبر SMS أو البريد.',
      p4Num: '04',
      p4Title: 'مهارات رقمية وحماية من الاحتيال',
      p4Body: 'دروس خفيفة وتدريبات احتيال تبقي الطلاب جاهزين وآمنين.',
      ctaTitle: 'استكشف جسر كاكوما',
      ctaDesc: 'تحقق من المسارات المؤهلة، أو سجّل بالهاتف أو البريد، أو انشر دفعة سرية.',
      ctaOpportunities: 'عرض الفرص',
      ctaStudent: 'بوابة الخريج',
      ctaPartner: 'بوابة الشركاء',
    },
    mentorsPage: {
      kicker: 'إرشاد مجاني · كاكوما وكالوبيي والخريجون',
      title: 'مرشدون موثوقون — لا تدفع أي رسوم أبداً',
      subtitle:
        '16 مدرباً وخبيراً تقنياً ومعلماً مهنياً وخريجاً يساعدون خريجي الثانوية على النجاح اليوم—مقابل KSH 0.',
      statVerifiedCount: 'مرشدون موثوقون',
      statFeeLabel: 'سياسة الرسوم',
      statFeeValue: 'KSH 0',
      statRequestsLabel: 'طلباتك',
      antiScamTitle: 'قاعدة المجانية: المرشد الحقيقي لا يطلب المال',
      antiScamDesc:
        'كل مرشد موثق عبر مراكز المخيم أو المعاهد التقنية أو روابط الخريجين. ارفض أي شخص يطلب M-Pesa أو رصيداً.',
      antiScamLink: 'أكاديمية السلامة',
      searchPlaceholder: 'ابحث بالاسم أو المنظمة أو المهارة...',
      locationAll: 'كل المناطق',
      locationKakuma: 'كاكوما 1–4',
      locationKalobeyei: 'كالوبيي',
      locationOnline: 'عبر الإنترنت / خريجون',
      trackAll: 'كل المسارات',
      verifiedTag: 'موثوق · مجاني',
      zeroFeeBadge: 'KSH 0 · مجاني',
      experienceSuffix: 'سنوات خبرة',
      languagesLabel: 'اللغات',
      availabilityLabel: 'الجلسات',
      verificationCheckLabel: 'موثق عبر',
      verifyPortalLink: 'موقع الشريك',
      requestBtn: 'اطلب جلسة مجانية',
      requestedBtn: 'تم إرسال الطلب',
      emptyTitle: 'لا يوجد مرشدون لهذا الفلتر',
      emptyDesc: 'امسح البحث أو اختر كل المسارات لعرض جميع المرشدين الـ 16.',
      resetFilters: 'عرض الكل',
      myRequestsTitle: 'طلبات الإرشاد المجاني',
      myRequestsClear: 'مسح',
      modalTitlePrefix: 'جلسة مجانية مع',
      modalSubtitle: 'دائماً KSH 0 مع حماية من الاحتيال.',
      modalTopicLabel: 'الموضوع',
      modalTopics: [
        'اختيار دورة تأهيلية أو مهنية',
        'المهارات الرقمية والذكاء الاصطناعي والعمل عن بُعد',
        'وثائق ومقالات المنح الدراسية',
        'الثقة بالنفس والابتعاد عن المخدرات',
      ],
      modalChannelLabel: 'طريقة التواصل المفضلة',
      modalChannels: ['مكتب المخيم', 'اتصال SMS مجاني', 'البريد الرسمي'],
      modalContactLabel: 'اسمك ورقم هاتفك',
      modalContactPlaceholder: 'مثال: صموئيل قاتلواك · 0712 345 678',
      modalMessageLabel: 'سؤالك أو هدفك',
      modalMessagePlaceholder: 'اكتب درجتك في KCSE وهدفك...',
      modalPledge: 'أعلم أن المرشدين الموثوقين لا يطلبون M-Pesa أو رصيداً أو رسوماً أبداً.',
      modalCancel: 'إلغاء',
      modalSubmit: 'إرسال الطلب المجاني',
      errContact: 'أدخل اسمك ورقم هاتفك.',
      errMessage: 'اكتب سؤالاً قصيراً (10 أحرف على الأقل).',
      errPledge: 'أكد تعهد المجانية أولاً.',
      requestSentBanner: 'تم حفظ الطلب المجاني (KSH 0).',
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
