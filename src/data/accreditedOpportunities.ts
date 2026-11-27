import type { CareerTrack, KcseGrade } from '../types/domain';

export interface AccreditedOpportunity {
  id: string;
  title: string;
  provider: string;
  accreditation: string;
  category:
    | 'Scholarship Track'
    | 'University Degree'
    | 'TVET & Vocational'
    | 'Digital Apprenticeship'
    | 'Bridging Course';
  minKcseGrade: KcseGrade;
  minKcsePoints: number;
  gradeNote: string;
  requiresRefugeeId: boolean;
  requiresTravelDoc: boolean;
  requiredSkillsCount: number;
  ageRule: string;
  campAccess: string;
  coverage: string;
  requiredDocuments: string[];
  officialVerifyGuide: string;
  officialUrl: string;
  careerTracks: (CareerTrack | 'All Tracks')[];
}

export const ACCREDITED_OPPORTUNITIES: AccreditedOpportunity[] = [
  {
    id: 'opp-dafi-kenya',
    title: 'DAFI Tertiary Scholarship Programme (Degree & Diploma)',
    provider: 'UNHCR & Windle International Kenya (WIK)',
    accreditation: 'UNHCR / Kenyan Public & Accredited Universities',
    category: 'Scholarship Track',
    minKcseGrade: 'C',
    minKcsePoints: 6,
    gradeNote:
      'Degree: C+ (Female) / B- (Male). Diploma: C (Female) / C+ (Male). Specific TVET calls accept C-.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: '28 years or younger',
    campAccess: 'Kakuma & Dadaab (Study in Kenyan Universities)',
    coverage: 'Full university/diploma tuition, living allowance, books & academic support',
    requiredDocuments: [
      'GoK Refugee ID, Alien Card, or valid UNHCR Proof of Registration / waiting slip',
      'Original KCSE Certificate / Result Slip & School Leaving Certificate',
      'Admission letter or application proof to a recognized Kenyan institution (if available)',
    ],
    officialVerifyGuide:
      'Verify calls directly at Windle International Kenya (WIK) Kakuma offices or the official UNHCR DAFI portal. Zero application fee.',
    officialUrl:
      'https://www.unhcr.org/what-we-do/build-better-futures/education/higher-education/dafi-tertiary-scholarship-programme',
    careerTracks: [
      'Healthcare & Community',
      'Education & Languages',
      'Software & Digital Work',
      'Business & Entrepreneurship',
      'Renewable Energy & Trades',
    ],
  },
  {
    id: 'opp-wusc-srp',
    title: 'WUSC Student Refugee Program (SRP)',
    provider: 'World University Service of Canada (WUSC)',
    accreditation: 'Canadian Universities & Colleges (Resettlement + Degree)',
    category: 'Scholarship Track',
    minKcseGrade: 'B-',
    minKcsePoints: 8,
    gradeNote:
      'Minimum KCSE B- (Female) and B+ (Male), plus strong English/French communication.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: '18–25 years (single, no dependents)',
    campAccess: 'Kakuma & Dadaab Camp Cohorts',
    coverage:
      'Full 1st-year university/college funding, resettlement sponsorship to Canada & campus peer support',
    requiredDocuments: [
      'Original UNHCR Proof of Registration & Government of Kenya Refugee ID',
      'Original KCSE Result Slip / Certificate & Secondary Leaving Certificate',
      'Minimum 3 years continuous refugee residency in Kenya',
    ],
    officialVerifyGuide:
      'Watch for annual official announcements through WUSC Kenya / UNHCR Kakuma education noticeboards. Never pay anyone promising SRP selection.',
    officialUrl: 'https://srp.wusc.ca/',
    careerTracks: [
      'Software & Digital Work',
      'Renewable Energy & Trades',
      'Healthcare & Community',
      'Business & Entrepreneurship',
      'Education & Languages',
    ],
  },
  {
    id: 'opp-mastercard-kenya',
    title: 'Mastercard Foundation Scholars Program (Kenya Partner Universities)',
    provider: 'USIU-Africa & University of Nairobi',
    accreditation: 'Kenya CUE Accredited Universities',
    category: 'Scholarship Track',
    minKcseGrade: 'C+',
    minKcsePoints: 7,
    gradeNote:
      'Minimum KCSE C+ for university entry (B- or higher for STEM/Health tracks). Refugees eligible up to age 32.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: 'Up to 32 years for refugee & displaced youth',
    campAccess: 'Open to Kakuma refugees & Kenyan youth',
    coverage: 'Full tuition, housing, monthly stipend, laptop, medical insurance & mentorship',
    requiredDocuments: [
      'Refugee Identity Card or official Attestation Certificate',
      'KCSE Certificate / Result Slip (or KNQA-equated secondary credentials)',
      'Evidence of financial need & community leadership',
    ],
    officialVerifyGuide:
      'Apply only through official partner university portals (USIU-Africa or University of Nairobi Financial Aid). Never send money to brokers.',
    officialUrl: 'https://mastercardfdn.org/all/scholars/',
    careerTracks: [
      'Software & Digital Work',
      'Business & Entrepreneurship',
      'Healthcare & Community',
      'Education & Languages',
    ],
  },
  {
    id: 'opp-kepler-snhu',
    title: 'Kepler Kakuma & SNHU GEM Competency Degree Pathway',
    provider: 'Kepler & Southern New Hampshire University (SNHU)',
    accreditation: 'NECHE Accredited US Associate & Bachelor’s Degrees',
    category: 'University Degree',
    minKcseGrade: 'C-',
    minKcsePoints: 5,
    gradeNote:
      'Requires high school completion (typically KCSE C- or equivalent) plus passing Kepler’s English, math, and critical-thinking entrance exam.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 2,
    ageRule: '18+ years',
    campAccess: 'Delivered directly in Kakuma & Kalobeyei',
    coverage:
      'Accredited BA/AA degrees in Management, Healthcare Management & Communications without leaving camp',
    requiredDocuments: [
      'UNHCR Manifest / Refugee ID or Kenyan National ID',
      'Secondary school completion certificate / KCSE slip',
      'Completed Kepler entrance readiness assessment',
    ],
    officialVerifyGuide:
      'Apply during official intake windows via Kepler’s Kakuma campus team or kepler.org. Complete Digital Skills Modules 01–03 first to prepare.',
    officialUrl: 'https://kepler.org/',
    careerTracks: [
      'Business & Entrepreneurship',
      'Healthcare & Community',
      'Software & Digital Work',
    ],
  },
  {
    id: 'opp-donbosco-technical',
    title: 'Don Bosco Kakuma — ICT, Electrical & Secretarial Technical Track',
    provider: 'Don Bosco Technical Institute Kakuma',
    accreditation: 'KNEC & NITA National Certification',
    category: 'TVET & Vocational',
    minKcseGrade: 'D-',
    minKcsePoints: 2,
    gradeNote:
      'Requires Form Four / KCSE completion (any grade D- and above) with foundational English literacy.',
    requiresRefugeeId: false,
    requiresTravelDoc: false,
    requiredSkillsCount: 0,
    ageRule: '16–30 years',
    campAccess: 'Kakuma Camp & Turkana Host Community',
    coverage: 'Certified technical training in Electrical Installation, ICT & Office Administration',
    requiredDocuments: [
      'Refugee KASI / Manifest Card or Kenyan National ID',
      'KCSE Result Slip or Secondary School Leaving Certificate',
    ],
    officialVerifyGuide:
      'Register in person at Don Bosco Technical Institute Kakuma compound or via donboscokakuma.org during term intake.',
    officialUrl: 'https://donboscokakuma.org/',
    careerTracks: [
      'Renewable Energy & Trades',
      'Software & Digital Work',
      'Business & Entrepreneurship',
    ],
  },
  {
    id: 'opp-donbosco-artisan',
    title: 'Don Bosco Kakuma — Solar, Welding, Plumbing & Masonry Trades',
    provider: 'Don Bosco Technical Institute Kakuma',
    accreditation: 'NITA Government Trade Test (Grades III–I)',
    category: 'TVET & Vocational',
    minKcseGrade: 'E',
    minKcsePoints: 1,
    gradeNote:
      'Open to all Form Four graduates including D, D-, and E grades. Focuses on practical ability and English/Kiswahili literacy.',
    requiresRefugeeId: false,
    requiresTravelDoc: false,
    requiredSkillsCount: 0,
    ageRule: '16+ years',
    campAccess: 'Kakuma 1–4 & Kalobeyei',
    coverage:
      'Hands-on artisan workshops in Solar PV, Welding, Plumbing, Carpentry, Masonry & Tailoring',
    requiredDocuments: [
      'Refugee Manifest / KASI Card or National ID',
      'Basic literacy check (no high KCSE cutoff required)',
    ],
    officialVerifyGuide:
      'Visit Don Bosco Kakuma admissions desk directly. Built specifically so lower KCSE grades never force youth into idleness.',
    officialUrl: 'https://donboscokakuma.org/',
    careerTracks: ['Renewable Energy & Trades', 'Business & Entrepreneurship'],
  },
  {
    id: 'opp-learning-lions',
    title: 'Learning Lions — Mobile LEAP & Digital Freelancing Bootcamp',
    provider: 'Learning Lions (Kakuma / Turkana)',
    accreditation: 'Industry Digital Skills & Freelance Readiness',
    category: 'Digital Apprenticeship',
    minKcseGrade: 'E',
    minKcsePoints: 1,
    gradeNote:
      'No strict KCSE cutoff—selection prioritizes motivation, problem-solving, and commitment to digital work.',
    requiresRefugeeId: false,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: '18–30 years',
    campAccess: 'Kakuma, Kalobeyei & Turkana County',
    coverage:
      'Free residential/hub ICT bootcamp covering graphic design, web development, animation & online freelancing',
    requiredDocuments: [
      'Refugee ID / Manifest or Kenyan National ID',
      'Completed Mobile LEAP problem-solving & motivation assessment',
    ],
    officialVerifyGuide:
      'Apply through learninglions.org when cohorts open. Complete Digital Skills Module 01 & 03 to strengthen your readiness.',
    officialUrl: 'https://www.learninglions.org/',
    careerTracks: ['Software & Digital Work', 'Business & Entrepreneurship'],
  },
  {
    id: 'opp-jrs-bridging',
    title: 'JRS Kakuma — Livelihoods, Languages & Digital Bridging',
    provider: 'Jesuit Refugee Service (JRS) Kenya',
    accreditation: 'JRS Community & Tertiary Bridging Certificate',
    category: 'Bridging Course',
    minKcseGrade: 'E',
    minKcsePoints: 1,
    gradeNote:
      'Inclusive bridging across all Form Four results, especially supporting graduates missing travel papers or needing language/IT preparation.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 0,
    ageRule: '17+ years',
    campAccess: 'Kakuma 1–4 & Kalobeyei Learning Centers',
    coverage: 'Free short bridging courses in IT literacy, English, tailoring, and livelihood skills',
    requiredDocuments: [
      'UNHCR Proof of Registration / Refugee ID or Manifest',
      'Secondary School Leaving Certificate / KCSE Slip (if available)',
    ],
    officialVerifyGuide:
      'Contact JRS education focal points at Kakuma or Kalobeyei centers. All JRS training is 100% free.',
    officialUrl: 'https://jrs.net/en/country/kenya/',
    careerTracks: ['All Tracks'],
  },
];
