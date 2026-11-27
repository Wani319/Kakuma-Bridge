export interface SkillQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SkillModule {
  id: string;
  number: string;
  title: string;
  durationMinutes: number;
  outcome: string;
  lessons: {
    heading: string;
    body: string;
    practicalTip: string;
  }[];
  quiz: SkillQuizQuestion[];
}

export const DIGITAL_SKILL_MODULES: SkillModule[] = [
  {
    id: 'mod-workspace-basics',
    number: '01',
    title: 'Computer & Smartphone Literacy for Work',
    durationMinutes: 12,
    outcome: 'Organize academic files, write formal emails, and manage shared documents on slow connections.',
    lessons: [
      {
        heading: 'Clean File Naming & PDF Storage',
        body: 'Rename slips clearly (e.g., "Amina_Hassan_KCSE_Slip_2025.pdf") instead of "IMG_20260412.jpg". Keep one copy offline and one in a password-protected cloud drive.',
        practicalTip: 'Use a mobile scanner app in daylight to avoid glare and shadows.',
      },
      {
        heading: 'Writing a Formal Application Email',
        body: 'Include a clear Subject Line ("Solar PV Bridging — Ref #KB-402"), a polite greeting, and 3–4 short lines stating your KCSE grade and attached PDFs.',
        practicalTip: 'Test-send large PDFs to yourself first on slow connections.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Best filename for uploading your KCSE certificate?',
        options: [
          'WhatsApp Image 2026-03-01 at 10.22.jpg',
          'Peter_Deng_KCSE_Result_Slip.pdf',
          'doc1_final_final.jpg',
        ],
        correctIndex: 1,
        explanation: 'Clear PDFs with your full name prevent reviewers from misfiling documents.',
      },
      {
        id: 'q2',
        question: 'What belongs in the Subject Line of an application email?',
        options: [
          'Hello please help me',
          'Program Title and Reference Code',
          'Your phone PIN and M-Pesa number',
        ],
        correctIndex: 1,
        explanation: 'Program titles and codes help coordinators sort applications fast.',
      },
    ],
  },
  {
    id: 'mod-document-readiness',
    number: '02',
    title: 'Career Mapping & Document Readiness',
    durationMinutes: 15,
    outcome: 'Match your KCSE grade to realistic bridging tracks and write a graduate CV without formal job history.',
    lessons: [
      {
        heading: 'Every KCSE Grade Has a Next Step',
        body: 'A C-, D+, D, or D- never ends your career. Trade certificates, 12-week bridging cohorts, and digital apprenticeships turn practical work into steady income.',
        practicalTip: 'No passport yet? Prioritize camp-based or remote courses while waiting.',
      },
      {
        heading: 'Building a One-Page Graduate CV',
        body: 'Highlight school leadership, camp volunteering, languages spoken (English, Kiswahili, Arabic, etc.), and completed digital modules.',
        practicalTip: 'List one trusted referee such as your headteacher or zone youth leader.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Smartest step with a D+ and no Travel Document?',
        options: [
          'Give up on studying',
          'Pay an online broker KES 3,000 for a scholarship',
          'Join a local or remote bridging course accepting Refugee ID or KCSE slips',
        ],
        correctIndex: 2,
        explanation: 'Local bridging and vocational cohorts build certified skills without travel papers.',
      },
      {
        id: 'q2',
        question: 'What makes a graduate CV stand out without paid work history?',
        options: [
          'School leadership, volunteering, and multilingual skills',
          'Copying someone else’s university degree',
          'Leaving your phone number blank',
        ],
        correctIndex: 0,
        explanation: 'Languages, volunteering, and skill modules prove reliability to partners.',
      },
    ],
  },
  {
    id: 'mod-data-spreadsheets',
    number: '03',
    title: 'Spreadsheets & Digital Data Foundations',
    durationMinutes: 18,
    outcome: 'Use clean tables and basic formulas required by clinics, solar teams, and remote jobs.',
    lessons: [
      {
        heading: 'Why Clean Data Matters',
        body: 'Clinics and solar teams track inventory and attendance in spreadsheets. Use consistent dates (YYYY-MM-DD) and keep one value per cell.',
        practicalTip: 'Keep text out of number columns—enter "25" so formulas work.',
      },
      {
        heading: 'Core Formulas: SUM, AVERAGE, COUNTIF',
        body: 'Use =SUM(B2:B30) to total attendance or =COUNTIF(C2:C50, "Eligible") to count qualified trainees.',
        practicalTip: 'Check cell ranges so header rows are never summed.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why enter "19" instead of "19 years" in an Age column?',
        options: [
          'Formulas like AVERAGE only work on pure numbers',
          'Letters break the keyboard',
          'Numbers use less battery',
        ],
        correctIndex: 0,
        explanation: 'Pure numbers let spreadsheets calculate, sort, and filter cleanly.',
      },
      {
        id: 'q2',
        question: 'Which formula counts rows in C2:C20 matching "Eligible"?',
        options: [
          '=SUM(C2:C20)',
          '=COUNTIF(C2:C20, "Eligible")',
          '=MULTIPLY(C2:C20)',
        ],
        correctIndex: 1,
        explanation: 'COUNTIF counts cells in a range that match your condition.',
      },
    ],
  },
  {
    id: 'mod-mobile-ledger',
    number: '04',
    title: 'Mobile Money & Micro-Enterprise Ledgers',
    durationMinutes: 14,
    outcome: 'Track daily cash flow, avoid predatory loans, and protect mobile wallets.',
    lessons: [
      {
        heading: 'Separate Personal Cash from Stock Money',
        body: 'Mixing household spending with shop capital sinks small businesses fast. Log daily money in and out to see true profit.',
        practicalTip: 'Record M-Pesa codes alongside each sale or supplier payment.',
      },
      {
        heading: 'Zero-Trust Wallet Security',
        body: 'Never share your M-Pesa PIN or SMS verification code with callers claiming to send stipends. Real payouts never ask for OTP codes.',
        practicalTip: 'Set a SIM PIN lock in phone settings.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'A caller asks for a 4-digit SMS code to send your stipend. What do you do?',
        options: [
          'Read the code fast',
          'Hang up and never share OTP or PIN codes',
          'Send a photo of your Refugee ID',
        ],
        correctIndex: 1,
        explanation: 'Sharing SMS codes lets scammers hijack your wallet or SIM.',
      },
      {
        id: 'q2',
        question: 'Safest habit for a small youth business?',
        options: [
          'Separate stock cash from personal spending and log daily totals',
          'Spend daily revenue before counting profit',
          'Share your wallet PIN with friends',
        ],
        correctIndex: 0,
        explanation: 'Separating capital ensures you can restock and track profit.',
      },
    ],
  },
];

export interface ScamScenario {
  id: string;
  audience: 'Student' | 'Organization';
  channel: 'SMS' | 'WhatsApp' | 'Email';
  senderLabel: string;
  messageText: string;
  isScam: boolean;
  redFlags: string[];
  lesson: string;
}

export const SCAM_SCENARIOS: ScamScenario[] = [
  {
    id: 'scam-1',
    audience: 'Student',
    channel: 'SMS',
    senderLabel: '+254 712 889 401',
    messageText:
      'CONGRATULATIONS! You are selected for UNHCR-DAFI 2026 Full University Scholarship. Pay KES 1,850 registration fee via Paybill 522522 before 5PM today or slot goes to next student.',
    isScam: true,
    redFlags: [
      'Demands KES 1,850 M-Pesa fee',
      'Urgent 5PM deadline pressure',
      'Sent from an unverified mobile number',
    ],
    lesson: 'Real scholarships in Kakuma never charge Paybill or registration fees.',
  },
  {
    id: 'scam-2',
    audience: 'Student',
    channel: 'WhatsApp',
    senderLabel: 'Forwarded 5x · "Kakuma Youth Desk"',
    messageText:
      'Apply fast! Free laptops + Canada resettlement training for Form Four grads. Fill form at http://bit.ly/kakuma-free-grant-2026 and upload front/back photo of Refugee ID + Alien Card.',
    isScam: true,
    redFlags: [
      'Shortened bit.ly link hiding the destination',
      'Unrealistic "free laptops + resettlement" bait',
      'Collects Refugee ID photos for identity theft',
    ],
    lesson: 'Scammers use fake resettlement links to steal Refugee ID scans.',
  },
  {
    id: 'scam-3',
    audience: 'Student',
    channel: 'SMS',
    senderLabel: 'KakumaBridge',
    messageText:
      'Kakuma Bridge: You are eligible for Solar PV Technician Bridging (#KB-402). 12 seats left. Open Kakuma Bridge portal to apply. Zero fees.',
    isScam: false,
    redFlags: [],
    lesson: 'Real alerts point to the official portal with a code, zero fees, and no ID photo requests.',
  },
  {
    id: 'scam-4',
    audience: 'Organization',
    channel: 'Email',
    senderLabel: 'partner-coordinator-help@gmail.com',
    messageText:
      'Dear Officer, I am from the Camp Education Board. Please export your full Excel list of student phone numbers and Refugee IDs and reply to this Gmail so we can verify them.',
    isScam: true,
    redFlags: [
      'Uses a free @gmail.com address for official business',
      'Requests raw student phone numbers and IDs',
    ],
    lesson: 'Never export student phone numbers or IDs to unverified email addresses.',
  },
  {
    id: 'scam-5',
    audience: 'Organization',
    channel: 'WhatsApp',
    senderLabel: '+254 700 319 044',
    messageText:
      'Hello coordinator, please post your personal WhatsApp number and NGO office gate number on the camp noticeboard so Form Four students can message you directly for slots.',
    isScam: true,
    redFlags: [
      'Exposes staff phone numbers to spam and impersonation',
      'Lets scammers clone coordinator profiles to trick students',
    ],
    lesson: 'Blind matching keeps staff numbers hidden while filling cohorts accurately.',
  },
  {
    id: 'scam-6',
    audience: 'Student',
    channel: 'Email',
    senderLabel: 'noreply@kakuma-bridge-verified.org',
    messageText:
      'Eligibility Match: Community Health & Digital Records Track (#KB-415). Your KCSE C- meets the criteria. Log in to your account to review requirements and submit.',
    isScam: false,
    redFlags: [],
    lesson: 'No payment pressure, no risky links—directs you to sign into the official portal.',
  },
];
