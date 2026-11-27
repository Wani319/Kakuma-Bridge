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
    outcome: 'Organize academic files, write formal emails, and manage shared documents on low-bandwidth connections.',
    lessons: [
      {
        heading: 'Clean File Naming & PDF Storage',
        body: 'Many Kakuma graduates lose opportunities because their KCSE result slip or Refugee ID is saved as "IMG_20260412.jpg" inside a crowded WhatsApp folder. Rename important documents clearly, such as "Amina_Hassan_KCSE_Slip_2025.pdf", and keep one backup copy in offline storage and one in a password-protected cloud drive.',
        practicalTip: 'Use free mobile scanner tools to crop document edges neatly in bright daylight without glare.',
      },
      {
        heading: 'Writing a Formal Application Email',
        body: 'A strong email has three parts: a specific Subject Line ("Application for Solar PV Bridging — Ref #KB-402"), a polite greeting, and 4 short sentences stating your KCSE grade, your readiness, and attached files. Never leave the subject line blank or type in all capital letters.',
        practicalTip: 'Always test-send your email to yourself first if you are attaching scanned PDFs over slow 3G/4G.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Which filename is best when uploading your KCSE certificate to an application portal?',
        options: [
          'WhatsApp Image 2026-03-01 at 10.22.jpg',
          'Peter_Deng_KCSE_Result_Slip.pdf',
          'doc1_final_final.jpg',
        ],
        correctIndex: 1,
        explanation: 'Clear full-name PDFs prevent reviewers from misfiling or rejecting unreadable camera photos.',
      },
      {
        id: 'q2',
        question: 'What should you always include in the Subject Line of an opportunity email?',
        options: [
          'Hello please help me',
          'Program Title and Reference Code',
          'Your phone PIN and M-Pesa number',
        ],
        correctIndex: 1,
        explanation: 'Including the program title and reference code helps selection coordinators sort applications accurately.',
      },
    ],
  },
  {
    id: 'mod-document-readiness',
    number: '02',
    title: 'Career Mapping & Document Readiness',
    durationMinutes: 15,
    outcome: 'Match your KCSE grade band to realistic bridging tracks and build a verified CV even without formal job history.',
    lessons: [
      {
        heading: 'Every KCSE Grade Has a Constructive Next Step',
        body: 'Scoring a C-, D+, D, or D- does not end your career dream. Vocational craft certificates, 12-week technical bridging programs, and digital apprenticeships are specifically built to turn practical effort into certified income—keeping youth away from idle despair or risky street pressures.',
        practicalTip: 'If you lack a passport or Convention Travel Document today, prioritize camp-based or remote-first bridging courses while your papers process.',
      },
      {
        heading: 'Building a One-Page Graduate CV',
        body: 'Without prior paid jobs, highlight school leadership (club secretary, peer tutor, sports captain), community volunteering in your Kakuma zone, languages spoken (English, Kiswahili, Arabic, Nuer, Somali, etc.), and completed digital modules.',
        practicalTip: 'List one honest community referee such as your secondary school headteacher or zone youth leader.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'If you earned a D+ and currently lack a Travel Document, what is the smartest immediate strategy?',
        options: [
          'Give up on studying and ignore bridging notices',
          'Pay an online broker KES 3,000 for an international scholarship',
          'Enroll in a local or remote bridging course that accepts Refugee ID or KCSE slips',
        ],
        correctIndex: 2,
        explanation: 'Local bridging and vocational cohorts build certified skills without requiring international travel documents.',
      },
      {
        id: 'q2',
        question: 'What makes a Form Four graduate CV stand out without formal employment history?',
        options: [
          'School leadership, community service, and multilingual skills',
          'Copying someone else’s university degree',
          'Leaving the contact phone number blank',
        ],
        correctIndex: 0,
        explanation: 'Multilingual fluency, peer tutoring, and completed skill modules demonstrate reliability to training partners.',
      },
    ],
  },
  {
    id: 'mod-data-spreadsheets',
    number: '03',
    title: 'Spreadsheets & Digital Data Foundations',
    durationMinutes: 18,
    outcome: 'Use structured tables, basic formulas, and clean data entry needed by clinics, solar teams, and remote employers.',
    lessons: [
      {
        heading: 'Why Data Hygiene Matters in Camp Operations',
        body: 'Community clinics, solar microgrid teams, and logistics hubs rely on accurate spreadsheets to track inventory, attendance, and solar battery logs. Entering dates consistently (YYYY-MM-DD) and keeping one value per cell prevents costly reporting errors.',
        practicalTip: 'Never mix text units inside numeric columns—put "25" in the Seats column so SUM and AVERAGE formulas calculate cleanly.',
      },
      {
        heading: 'Essential Formulas: SUM, AVERAGE, and COUNTIF',
        body: 'Knowing how to total daily attendance with =SUM(B2:B30) or count qualified trainees with =COUNTIF(C2:C50, "Eligible") immediately qualifies you for junior data-clerk internships.',
        practicalTip: 'Double-check cell ranges before sharing a sheet so no header row is accidentally summed.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Why should a column tracking participant ages contain only numbers like "19" instead of "19 years"?',
        options: [
          'Because spreadsheets can only run formulas like AVERAGE on pure numeric values',
          'Because typing letters breaks the keyboard',
          'Because numbers use more battery power',
        ],
        correctIndex: 0,
        explanation: 'Keeping numbers separate from text labels allows formulas, sorting, and filtering to work properly.',
      },
      {
        id: 'q2',
        question: 'Which formula counts how many rows in C2:C20 contain the word "Eligible"?',
        options: [
          '=SUM(C2:C20)',
          '=COUNTIF(C2:C20, "Eligible")',
          '=MULTIPLY(C2:C20)',
        ],
        correctIndex: 1,
        explanation: 'COUNTIF checks a range against a specific condition and returns the matching row count.',
      },
    ],
  },
  {
    id: 'mod-mobile-ledger',
    number: '04',
    title: 'Mobile Money & Micro-Enterprise Ledgers',
    durationMinutes: 14,
    outcome: 'Track daily income, avoid predatory lending traps, and protect mobile wallet accounts.',
    lessons: [
      {
        heading: 'Separating Personal Cash from Trade Capital',
        body: 'Many small camp businesses fail in month one because personal household spending mixes with stock money. Recording every shillings-in and shillings-out transaction daily lets you see true profit before restocking.',
        practicalTip: 'Write down every M-Pesa transaction code alongside the customer or supplier purpose.',
      },
      {
        heading: 'Zero-Trust Mobile Wallet Security',
        body: 'Never share your M-Pesa PIN or SIM-swap confirmation code with anyone claiming to be a scholarship officer, customer care agent, or NGO dispatcher. Official disbursements never require you to read back an OTP.',
        practicalTip: 'Enable SIM PIN lock on your phone settings so a lost device cannot be drained.',
      },
    ],
    quiz: [
      {
        id: 'q1',
        question: 'A caller says they are sending your scholarship stipend and asks you to read out the 4-digit SMS code you just received. What should you do?',
        options: [
          'Read the code immediately so you do not miss the stipend',
          'Hang up immediately and never share OTP or PIN codes',
          'Send a photo of your Refugee ID first',
        ],
        correctIndex: 1,
        explanation: 'That SMS code is likely a wallet takeover or SIM-swap authorization. Never share OTP codes.',
      },
      {
        id: 'q2',
        question: 'What is the safest habit when running a small youth enterprise?',
        options: [
          'Keep business stock cash separate from personal spending and log daily totals',
          'Spend all daily revenue before counting profit',
          'Share your wallet PIN with all friends',
        ],
        correctIndex: 0,
        explanation: 'Separating capital from personal cash ensures you can always restock and measure real profit.',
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
      'Uses artificial 5PM deadline pressure',
      'Sent from an unverified personal mobile number',
    ],
    lesson:
      'Legitimate scholarships in Kakuma never charge application or registration fees via Paybill or personal mobile numbers.',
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
      'Shortened bit.ly link hiding true destination',
      'Combines unrealistic "free laptops + resettlement" bait',
      'Harvests high-resolution photos of Refugee IDs for identity fraud',
    ],
    lesson:
      'Identity thieves use fake resettlement links to collect Refugee ID scans and sell or misuse victim identities.',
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
    lesson:
      'Official alerts direct you to log into the verified platform using a reference code, ask for zero money, and never request ID photos over SMS.',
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
      'Claims official authority from a free @gmail.com address',
      'Asks to bypass privacy protections and export raw student PII',
    ],
    lesson:
      'Organizations must never export raw student phone numbers or IDs to unverified email addresses. Keep candidate review inside access-controlled portals.',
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
      'Exposes organization staff numbers to harassment, impersonation, and spam',
      'Allows scammers to clone coordinator profile photos and scam students',
    ],
    lesson:
      'Blind-matching protects organizations by keeping staff names, phone numbers, and office details hidden while still filling cohorts accurately.',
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
    lesson:
      'No urgent payment, no suspicious attachments, and encourages signing into the official portal rather than replying with personal documents.',
  },
];
