import type { Timestamp } from 'firebase/firestore';

export type CampZone =
  | 'Kakuma 1'
  | 'Kakuma 2'
  | 'Kakuma 3'
  | 'Kakuma 4'
  | 'Kalobeyei Settlement';

export const CAMP_ZONES: CampZone[] = [
  'Kakuma 1',
  'Kakuma 2',
  'Kakuma 3',
  'Kakuma 4',
  'Kalobeyei Settlement',
];

export type KcseGrade =
  | 'A'
  | 'A-'
  | 'B+'
  | 'B'
  | 'B-'
  | 'C+'
  | 'C'
  | 'C-'
  | 'D+'
  | 'D'
  | 'D-'
  | 'E';

export const KCSE_GRADES: { grade: KcseGrade; points: number; bandLabel: string }[] = [
  { grade: 'A', points: 12, bandLabel: 'University & Full Scholarship Band' },
  { grade: 'A-', points: 11, bandLabel: 'University & Full Scholarship Band' },
  { grade: 'B+', points: 10, bandLabel: 'University & Degree Band' },
  { grade: 'B', points: 9, bandLabel: 'University & Degree Band' },
  { grade: 'B-', points: 8, bandLabel: 'Diploma & Scholarship Prep Band' },
  { grade: 'C+', points: 7, bandLabel: 'University Minimum / Diploma Band' },
  { grade: 'C', points: 6, bandLabel: 'Diploma & Technical Bridging Band' },
  { grade: 'C-', points: 5, bandLabel: 'Diploma Bridging & Trades Band' },
  { grade: 'D+', points: 4, bandLabel: 'Certificate & Craft Bridging Band' },
  { grade: 'D', points: 3, bandLabel: 'Vocational & Artisan Bridging Band' },
  { grade: 'D-', points: 2, bandLabel: 'Foundation Skills & Apprenticeship Band' },
  { grade: 'E', points: 1, bandLabel: 'Foundation Skills & Guided Bridging Band' },
];

export function gradeToPoints(grade: KcseGrade): number {
  return KCSE_GRADES.find((g) => g.grade === grade)?.points ?? 1;
}

export type CareerTrack =
  | 'Software & Digital Work'
  | 'Renewable Energy & Trades'
  | 'Healthcare & Community'
  | 'Business & Entrepreneurship'
  | 'Education & Languages';

export const CAREER_TRACKS: CareerTrack[] = [
  'Software & Digital Work',
  'Renewable Energy & Trades',
  'Healthcare & Community',
  'Business & Entrepreneurship',
  'Education & Languages',
];

export type ProgramCategory =
  | 'Bridging Course'
  | 'Vocational Training'
  | 'Scholarship Track'
  | 'Digital Apprenticeship';

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  'Bridging Course',
  'Vocational Training',
  'Scholarship Track',
  'Digital Apprenticeship',
];

export type AlertChannel = 'SMS' | 'Email' | 'Both';

export interface StudentProfile {
  uid: string;
  aliasCode: string;
  fullName: string;
  email: string;
  phone: string;
  campZone: CampZone;
  kcseGrade: KcseGrade;
  kcsePoints: number;
  careerTrack: CareerTrack;
  hasRefugeeId: boolean;
  hasKcseSlip: boolean;
  hasTravelDoc: boolean;
  alertPreference: AlertChannel;
  completedModules: string[];
  safetyQuizPassed: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface StudentReadiness {
  uid: string;
  aliasCode: string;
  campZone: CampZone;
  kcseGrade: KcseGrade;
  kcsePoints: number;
  careerTrack: CareerTrack;
  hasRefugeeId: boolean;
  hasKcseSlip: boolean;
  hasTravelDoc: boolean;
  completedModulesCount: number;
  alertPreference: AlertChannel;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface OrganizationPrivate {
  uid: string;
  orgName: string;
  coordinatorName: string;
  coordinatorEmail: string;
  coordinatorPhone: string;
  campOfficeZone: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface BlindProgram {
  id: string;
  ownerId: string;
  blindRefCode: string;
  title: string;
  category: ProgramCategory;
  description: string;
  careerTrack: CareerTrack | 'All Tracks';
  targetQuota: number;
  enrolledCount: number;
  minKcseGrade: KcseGrade;
  minKcsePoints: number;
  requiresRefugeeId: boolean;
  requiresTravelDoc: boolean;
  requiredSkillsCount: number;
  durationWeeks: number;
  alertChannel: AlertChannel;
  status: 'open' | 'filled' | 'closed';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type ApplicationStatus = 'submitted' | 'shortlisted' | 'accepted' | 'waitlisted';

export interface ProgramApplication {
  id: string;
  studentId: string;
  studentAlias: string;
  studentKcseGrade: string;
  studentKcsePoints: number;
  studentCareerTrack: string;
  studentSkillsCount: number;
  hasRefugeeId: boolean;
  hasTravelDoc: boolean;
  programId: string;
  programOwnerId: string;
  programTitle: string;
  blindRefCode: string;
  motivationNote: string;
  contactChannel: AlertChannel;
  status: ApplicationStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface EligibilityAlert {
  id: string;
  studentId: string;
  programId: string;
  programOwnerId: string;
  blindRefCode: string;
  programTitle: string;
  channel: AlertChannel;
  recipientMasked: string;
  smsBody: string;
  emailSubject: string;
  emailBody: string;
  matchReason: string;
  status: 'sent' | 'read' | 'applied';
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}
