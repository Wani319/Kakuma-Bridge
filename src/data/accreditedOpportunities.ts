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
    gradeNote: 'Degree: C+ (F) / B- (M). Diploma: C (F) / C+ (M). Select TVET: C-.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: '28 yrs or under',
    campAccess: 'Kakuma & Dadaab (Kenyan Universities)',
    coverage: 'Full tuition, stipend, books & academic support',
    requiredDocuments: [
      'GoK Refugee ID, Alien Card, or UNHCR Proof of Registration',
      'KCSE Certificate / Result Slip & Leaving Certificate',
      'University admission or application proof (if available)',
    ],
    officialVerifyGuide: 'Verify at WIK Kakuma offices or the UNHCR DAFI portal. Zero fees.',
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
    gradeNote: 'Min KCSE B- (F) / B+ (M), plus strong English or French.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: '18–25 yrs (single, no dependents)',
    campAccess: 'Kakuma & Dadaab',
    coverage: 'Full 1st-year funding, resettlement to Canada & campus support',
    requiredDocuments: [
      'UNHCR Proof of Registration & GoK Refugee ID',
      'KCSE Result Slip / Certificate & Leaving Certificate',
      'At least 3 years continuous refugee residency in Kenya',
    ],
    officialVerifyGuide: 'Check WUSC Kenya / UNHCR Kakuma noticeboards annually. Never pay anyone.',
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
    title: 'Mastercard Foundation Scholars Program (Kenya)',
    provider: 'USIU-Africa & University of Nairobi',
    accreditation: 'Kenya CUE Accredited Universities',
    category: 'Scholarship Track',
    minKcseGrade: 'C+',
    minKcsePoints: 7,
    gradeNote: 'Min KCSE C+ (B- for STEM/Health). Refugees eligible up to age 32.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: 'Up to 32 yrs',
    campAccess: 'Kakuma refugees & Kenyan youth',
    coverage: 'Full tuition, housing, stipend, laptop, medical cover & mentorship',
    requiredDocuments: [
      'Refugee ID or official Attestation Certificate',
      'KCSE Certificate / Result Slip (or KNQA equivalent)',
      'Proof of financial need & community leadership',
    ],
    officialVerifyGuide: 'Apply via official USIU-Africa or UoN portals only. Never pay brokers.',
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
    title: 'Kepler Kakuma & SNHU GEM Degree Pathway',
    provider: 'Kepler & Southern New Hampshire University (SNHU)',
    accreditation: 'NECHE Accredited US Degrees',
    category: 'University Degree',
    minKcseGrade: 'C-',
    minKcsePoints: 5,
    gradeNote: 'High school completion (usually KCSE C-) plus Kepler entrance exam.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 2,
    ageRule: '18+ yrs',
    campAccess: 'Kakuma & Kalobeyei',
    coverage: 'US degrees in Management, Healthcare & Communications inside camp',
    requiredDocuments: [
      'UNHCR Manifest / Refugee ID or National ID',
      'High school certificate / KCSE slip',
      'Kepler entrance assessment',
    ],
    officialVerifyGuide: 'Apply via Kepler Kakuma or kepler.org. Complete Modules 01–03 first.',
    officialUrl: 'https://kepler.org/',
    careerTracks: [
      'Business & Entrepreneurship',
      'Healthcare & Community',
      'Software & Digital Work',
    ],
  },
  {
    id: 'opp-donbosco-technical',
    title: 'Don Bosco Kakuma — ICT, Electrical & Secretarial',
    provider: 'Don Bosco Technical Institute Kakuma',
    accreditation: 'KNEC & NITA National Certification',
    category: 'TVET & Vocational',
    minKcseGrade: 'D-',
    minKcsePoints: 2,
    gradeNote: 'Form Four completion (D- and above) with basic English.',
    requiresRefugeeId: false,
    requiresTravelDoc: false,
    requiredSkillsCount: 0,
    ageRule: '16–30 yrs',
    campAccess: 'Kakuma Camp & Host Community',
    coverage: 'Certified training in Electrical Installation, ICT & Office Admin',
    requiredDocuments: [
      'Refugee KASI / Manifest Card or National ID',
      'KCSE Result Slip or Leaving Certificate',
    ],
    officialVerifyGuide: 'Register in person at Don Bosco Kakuma or via donboscokakuma.org.',
    officialUrl: 'https://donboscokakuma.org/',
    careerTracks: [
      'Renewable Energy & Trades',
      'Software & Digital Work',
      'Business & Entrepreneurship',
    ],
  },
  {
    id: 'opp-donbosco-artisan',
    title: 'Don Bosco Kakuma — Solar, Welding, Plumbing & Masonry',
    provider: 'Don Bosco Technical Institute Kakuma',
    accreditation: 'NITA Trade Test (Grades III–I)',
    category: 'TVET & Vocational',
    minKcseGrade: 'E',
    minKcsePoints: 1,
    gradeNote: 'Open to all Form Four grades (D, D-, E). Focuses on practical ability.',
    requiresRefugeeId: false,
    requiresTravelDoc: false,
    requiredSkillsCount: 0,
    ageRule: '16+ yrs',
    campAccess: 'Kakuma 1–4 & Kalobeyei',
    coverage: 'Hands-on workshops in Solar PV, Welding, Plumbing, Carpentry & Tailoring',
    requiredDocuments: [
      'Refugee Manifest / KASI Card or National ID',
      'Basic literacy check (no KCSE cutoff)',
    ],
    officialVerifyGuide: 'Visit the Don Bosco Kakuma admissions desk directly.',
    officialUrl: 'https://donboscokakuma.org/',
    careerTracks: ['Renewable Energy & Trades', 'Business & Entrepreneurship'],
  },
  {
    id: 'opp-learning-lions',
    title: 'Learning Lions — Mobile LEAP & Digital Bootcamp',
    provider: 'Learning Lions (Kakuma / Turkana)',
    accreditation: 'Digital Skills & Freelance Readiness',
    category: 'Digital Apprenticeship',
    minKcseGrade: 'E',
    minKcsePoints: 1,
    gradeNote: 'No KCSE cutoff—selection focuses on motivation and problem-solving.',
    requiresRefugeeId: false,
    requiresTravelDoc: false,
    requiredSkillsCount: 1,
    ageRule: '18–30 yrs',
    campAccess: 'Kakuma, Kalobeyei & Turkana',
    coverage: 'Free ICT bootcamp in graphic design, web dev, animation & freelancing',
    requiredDocuments: [
      'Refugee ID / Manifest or National ID',
      'Mobile LEAP problem-solving assessment',
    ],
    officialVerifyGuide: 'Apply via learninglions.org. Finish Digital Modules 01 & 03 first.',
    officialUrl: 'https://www.learninglions.org/',
    careerTracks: ['Software & Digital Work', 'Business & Entrepreneurship'],
  },
  {
    id: 'opp-jrs-bridging',
    title: 'JRS Kakuma — Livelihoods, Languages & Digital Bridging',
    provider: 'Jesuit Refugee Service (JRS) Kenya',
    accreditation: 'JRS Community & Bridging Certificate',
    category: 'Bridging Course',
    minKcseGrade: 'E',
    minKcsePoints: 1,
    gradeNote: 'Open to all Form Four results, including those missing travel papers.',
    requiresRefugeeId: true,
    requiresTravelDoc: false,
    requiredSkillsCount: 0,
    ageRule: '17+ yrs',
    campAccess: 'Kakuma 1–4 & Kalobeyei Centers',
    coverage: 'Free short courses in IT literacy, English, tailoring & livelihoods',
    requiredDocuments: [
      'UNHCR Proof of Registration / Refugee ID or Manifest',
      'Leaving Certificate / KCSE Slip (if available)',
    ],
    officialVerifyGuide: 'Contact JRS education desks at Kakuma or Kalobeyei centers. 100% free.',
    officialUrl: 'https://jrs.net/en/country/kenya/',
    careerTracks: ['All Tracks'],
  },
];
