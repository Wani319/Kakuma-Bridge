import type { AccreditedOpportunity } from '../data/accreditedOpportunities';
import type { Language } from '../i18n/I18nContext';
import { TRANSLATIONS } from '../i18n/translations';
import type {
  AlertChannel,
  BlindProgram,
  StudentProfile,
  StudentReadiness,
} from '../types/domain';

export interface MatchEvaluation {
  eligible: boolean;
  score: number;
  matchedReasons: string[];
  blockers: string[];
  bridgingTip?: string;
}

export function evaluateAccreditedOpportunity(
  candidate: {
    kcseGrade: string;
    kcsePoints: number;
    careerTrack: string;
    hasRefugeeId: boolean;
    hasTravelDoc: boolean;
    completedModulesCount: number;
  },
  opp: AccreditedOpportunity,
  lang: Language = 'en'
): MatchEvaluation {
  const matchedReasons: string[] = [];
  const blockers: string[] = [];
  let score = 0;

  const trackLabel = TRANSLATIONS[lang].domains.tracks[candidate.careerTrack] || candidate.careerTrack;

  if (candidate.kcsePoints >= opp.minKcsePoints) {
    matchedReasons.push(
      lang === 'sw'
        ? `KCSE ${candidate.kcseGrade} inakidhi kiwango cha chini ${opp.minKcseGrade}`
        : lang === 'ar'
        ? `درجة KCSE ${candidate.kcseGrade} تستوفي الحد الأدنى ${opp.minKcseGrade}`
        : `KCSE ${candidate.kcseGrade} meets base ${opp.minKcseGrade} requirement`
    );
    score += 40;
  } else {
    blockers.push(
      lang === 'sw'
        ? `Inahitaji KCSE ya chini ${opp.minKcseGrade} (yako ni ${candidate.kcseGrade})`
        : lang === 'ar'
        ? `يتطلب الحد الأدنى KCSE ${opp.minKcseGrade} (درجتك ${candidate.kcseGrade})`
        : `Requires minimum KCSE ${opp.minKcseGrade} (yours is ${candidate.kcseGrade})`
    );
  }

  if (!opp.requiresRefugeeId || candidate.hasRefugeeId) {
    matchedReasons.push(
      opp.requiresRefugeeId
        ? lang === 'sw'
          ? 'Kitambulisho cha Mkimbizi / Usajili kimethibitishwa'
          : lang === 'ar'
          ? 'بطاقة اللاجئ / التسجيل متوفرة'
          : 'Refugee ID / Registration verified'
        : lang === 'sw'
        ? 'Wazi kwa Manifest au Kitambulisho cha Taifa'
        : lang === 'ar'
        ? 'مفتوح بكشف المفوضية أو الهوية الوطنية'
        : 'Open with Manifest or National ID'
    );
    score += 20;
  } else {
    blockers.push(
      lang === 'sw'
        ? 'Inahitaji Kitambulisho cha Mkimbizi, Alien Card, au Usajili wa UNHCR'
        : lang === 'ar'
        ? 'يتطلب بطاقة لاجئ أو إثبات تسجيل من المفوضية'
        : 'Requires Refugee ID, Alien Card, or UNHCR Proof of Registration'
    );
  }

  if (!opp.requiresTravelDoc || candidate.hasTravelDoc) {
    matchedReasons.push(
      opp.requiresTravelDoc
        ? lang === 'sw'
          ? 'Hati ya kusafiria iko tayari'
          : lang === 'ar'
          ? 'وثيقة السفر جاهزة'
          : 'Travel document ready'
        : lang === 'sw'
        ? 'Haihitaji pasipoti wala hati ya kusafiria'
        : lang === 'ar'
        ? 'لا يتطلب جواز سفر أو وثيقة سفر'
        : 'No passport or travel document needed'
    );
    score += 20;
  } else {
    blockers.push(
      lang === 'sw'
        ? 'Inahitaji Pasipoti / Hati ya Kusafiria'
        : lang === 'ar'
        ? 'يتطلب جواز سفر / وثيقة سفر'
        : 'Requires Passport / Travel Document'
    );
  }

  if (candidate.completedModulesCount >= opp.requiredSkillsCount) {
    matchedReasons.push(
      opp.requiredSkillsCount === 0
        ? lang === 'sw'
          ? 'Hakuna sharti la moduli za kidijitali'
          : lang === 'ar'
          ? 'لا يشترط وحدات رقمية مسبقة'
          : 'No digital prerequisite modules'
        : lang === 'sw'
        ? `Moduli ${candidate.completedModulesCount}/${opp.requiredSkillsCount} za kidijitali zimekamilika`
        : lang === 'ar'
        ? `تم إتمام ${candidate.completedModulesCount}/${opp.requiredSkillsCount} وحدات رقمية`
        : `${candidate.completedModulesCount}/${opp.requiredSkillsCount} digital modules completed`
    );
    score += 10;
  } else {
    const missing = opp.requiredSkillsCount - candidate.completedModulesCount;
    blockers.push(
      lang === 'sw'
        ? `Kamilisha moduli ${missing} zaidi za kidijitali kuwa tayari`
        : lang === 'ar'
        ? `أكمل ${missing} وحدة رقمية إضافية لتكون جاهزاً`
        : `Finish ${missing} more digital skill module${missing > 1 ? 's' : ''} to be ready`
    );
  }

  if (
    opp.careerTracks.includes('All Tracks') ||
    opp.careerTracks.includes(candidate.careerTrack as never)
  ) {
    matchedReasons.push(
      lang === 'sw'
        ? `Inalingana na lengo lako la ${trackLabel}`
        : lang === 'ar'
        ? `يتناسب مع هدفك في ${trackLabel}`
        : `Fits your ${trackLabel} goal`
    );
    score += 10;
  }

  let bridgingTip: string | undefined;
  if (blockers.length > 0 && candidate.kcsePoints < opp.minKcsePoints) {
    bridgingTip =
      lang === 'sw'
        ? 'Fikiria Don Bosco TVET, Learning Lions, au JRS Bridging huku ukijenga vyeti vya vitendo.'
        : lang === 'ar'
        ? 'فكّر في برامج دون بوسكو المهنية أو Learning Lions أو JRS لبناء شهادة عملية.'
        : 'Consider Don Bosco TVET, Learning Lions, or JRS Bridging while building practical certification.';
  } else if (blockers.length > 0 && candidate.completedModulesCount < opp.requiredSkillsCount) {
    bridgingTip =
      lang === 'sw'
        ? 'Kamilisha moduli za Ujuzi wa Kidijitali kwenye programu hii ili kukidhi vigezo.'
        : lang === 'ar'
        ? 'أكمل وحدات المهارات الرقمية في هذه المنصة لاستيفاء شروط الجاهزية.'
        : 'Complete the Digital Skills modules in this app to meet readiness criteria.';
  }

  return {
    eligible: blockers.length === 0,
    score: Math.min(100, score),
    matchedReasons,
    blockers,
    bridgingTip,
  };
}

export function evaluateStudentEligibility(
  candidate: Pick<
    StudentProfile | StudentReadiness,
    'kcseGrade' | 'kcsePoints' | 'careerTrack' | 'hasRefugeeId' | 'hasTravelDoc'
  > & { completedModulesCount: number },
  program: BlindProgram,
  lang: Language = 'en'
): MatchEvaluation {
  const matchedReasons: string[] = [];
  const blockers: string[] = [];
  let score = 0;

  const trackLabel = TRANSLATIONS[lang].domains.tracks[candidate.careerTrack] || candidate.careerTrack;

  if (program.status !== 'open' || program.enrolledCount >= program.targetQuota) {
    blockers.push(
      lang === 'sw'
        ? 'Nafasi za programu zimejaa au zimefungwa kwa sasa.'
        : lang === 'ar'
        ? 'مقاعد البرنامج ممتلئة أو مغلقة حالياً.'
        : 'Program quota is currently filled or closed.'
    );
  } else {
    const seatsLeft = program.targetQuota - program.enrolledCount;
    matchedReasons.push(
      lang === 'sw'
        ? `Nafasi ${seatsLeft} kati ya ${program.targetQuota} zimebaki`
        : lang === 'ar'
        ? `تبقى ${seatsLeft} من أصل ${program.targetQuota} مقعداً`
        : `${seatsLeft} of ${program.targetQuota} seats remaining`
    );
    score += 15;
  }

  if (candidate.kcsePoints >= program.minKcsePoints) {
    matchedReasons.push(
      lang === 'sw'
        ? `KCSE ${candidate.kcseGrade} inakidhi kiwango cha chini ${program.minKcseGrade}`
        : lang === 'ar'
        ? `درجة KCSE ${candidate.kcseGrade} تستوفي الحد الأدنى ${program.minKcseGrade}`
        : `KCSE ${candidate.kcseGrade} meets minimum ${program.minKcseGrade}`
    );
    score += 35;
  } else {
    blockers.push(
      lang === 'sw'
        ? `Inahitaji KCSE ya chini ${program.minKcseGrade} (yako ni ${candidate.kcseGrade})`
        : lang === 'ar'
        ? `يتطلب الحد الأدنى KCSE ${program.minKcseGrade} (درجتك ${candidate.kcseGrade})`
        : `Requires minimum KCSE ${program.minKcseGrade} (yours is ${candidate.kcseGrade})`
    );
  }

  if (!program.requiresRefugeeId || candidate.hasRefugeeId) {
    matchedReasons.push(
      program.requiresRefugeeId
        ? lang === 'sw'
          ? 'Kitambulisho cha Mkimbizi / Alien Card kimethibitishwa'
          : lang === 'ar'
          ? 'تم التحقق من بطاقة اللاجئ'
          : 'Refugee ID / Alien Card verified'
        : lang === 'sw'
        ? 'Haihitaji Kitambulisho cha Mkimbizi'
        : lang === 'ar'
        ? 'لا يتطلب بطاقة لاجئ'
        : 'No Refugee ID required'
    );
    score += 15;
  } else {
    blockers.push(
      lang === 'sw'
        ? 'Inahitaji Kitambulisho cha Mkimbizi / Alien Card'
        : lang === 'ar'
        ? 'يتطلب بطاقة لاجئ سارية'
        : 'Requires valid Refugee ID / Alien Card'
    );
  }

  if (!program.requiresTravelDoc || candidate.hasTravelDoc) {
    matchedReasons.push(
      program.requiresTravelDoc
        ? lang === 'sw'
          ? 'Hati ya kusafiria imethibitishwa'
          : lang === 'ar'
          ? 'تم التحقق من وثيقة السفر'
          : 'Travel document verified'
        : lang === 'sw'
        ? 'Haihitaji hati ya kusafiria'
        : lang === 'ar'
        ? 'لا يتطلب وثيقة سفر'
        : 'No travel document needed'
    );
    score += 15;
  } else {
    blockers.push(
      lang === 'sw'
        ? 'Inahitaji Pasipoti / Hati ya Kusafiria'
        : lang === 'ar'
        ? 'يتطلب جواز سفر / وثيقة سفر'
        : 'Requires Passport / Convention Travel Document'
    );
  }

  if (candidate.completedModulesCount >= program.requiredSkillsCount) {
    matchedReasons.push(
      program.requiredSkillsCount === 0
        ? lang === 'sw'
          ? 'Hakuna sharti la moduli za kidijitali'
          : lang === 'ar'
          ? 'لا يشترط وحدات رقمية مسبقة'
          : 'No prerequisite digital modules'
        : lang === 'sw'
        ? `Moduli ${candidate.completedModulesCount}/${program.requiredSkillsCount} za kidijitali zimekamilika`
        : lang === 'ar'
        ? `تم إتمام ${candidate.completedModulesCount}/${program.requiredSkillsCount} وحدات رقمية`
        : `${candidate.completedModulesCount}/${program.requiredSkillsCount} digital modules completed`
    );
    score += 10;
  } else {
    const missing = program.requiredSkillsCount - candidate.completedModulesCount;
    blockers.push(
      lang === 'sw'
        ? `Kamilisha moduli ${missing} zaidi za kidijitali kufungua`
        : lang === 'ar'
        ? `أكمل ${missing} وحدة رقمية إضافية للفتح`
        : `Complete ${missing} more digital skill module${missing > 1 ? 's' : ''} to unlock`
    );
  }

  if (program.careerTrack === 'All Tracks' || program.careerTrack === candidate.careerTrack) {
    matchedReasons.push(
      program.careerTrack === 'All Tracks'
        ? lang === 'sw'
          ? 'Wazi kwa ndoto zote za taaluma'
          : lang === 'ar'
          ? 'مفتوح لجميع المسارات المهنية'
          : 'Open to all career dreams'
        : lang === 'sw'
        ? `Inalingana na ${trackLabel}`
        : lang === 'ar'
        ? `متوافق مع ${trackLabel}`
        : `Aligned with ${trackLabel}`
    );
    score += 10;
  }

  let bridgingTip: string | undefined;
  if (blockers.length > 0 && !candidate.hasTravelDoc && program.requiresTravelDoc) {
    bridgingTip =
      lang === 'sw'
        ? 'Chuja "Hazihitaji Pasipoti" kwa kozi za daraja unaposubiri hati za kusafiria.'
        : lang === 'ar'
        ? 'قم بالتصفية على "لا تتطلب وثيقة سفر" أثناء معالجة أوراق سفرك.'
        : 'Filter for "No Travel Doc Needed" bridging programs while processing your travel papers.';
  } else if (
    blockers.length > 0 &&
    candidate.completedModulesCount < program.requiredSkillsCount
  ) {
    bridgingTip =
      lang === 'sw'
        ? 'Maliza moduli za Ujuzi wa Kidijitali kwenye kituo cha mafunzo kufuzu mara moja.'
        : lang === 'ar'
        ? 'أنهِ وحدات المهارات الرقمية في مركز التعلم لتتأهل فوراً.'
        : 'Finish the Digital Skills modules in the learning hub to qualify immediately.';
  }

  return {
    eligible: blockers.length === 0,
    score: Math.min(100, score),
    matchedReasons,
    blockers,
    bridgingTip,
  };
}

export function maskContact(phone: string, email: string, channel: AlertChannel): string {
  const cleanPhone = phone.trim();
  const maskedPhone =
    cleanPhone.length >= 6
      ? `${cleanPhone.slice(0, 5)}***${cleanPhone.slice(-3)}`
      : cleanPhone || '+2547***000';
  const atIdx = email.indexOf('@');
  const maskedEmail =
    atIdx > 1
      ? `${email.slice(0, 2)}***${email.slice(atIdx)}`
      : email || 'student@kakuma.org';

  if (channel === 'SMS') return maskedPhone;
  if (channel === 'Email') return maskedEmail;
  return `${maskedPhone} · ${maskedEmail}`;
}

export function buildAlertPayloads(
  program: BlindProgram,
  matchedReasons: string[]
): {
  smsBody: string;
  emailSubject: string;
  emailBody: string;
  matchReason: string;
} {
  const seatsLeft = Math.max(0, program.targetQuota - program.enrolledCount);
  const shortTitle =
    program.title.length > 42 ? `${program.title.slice(0, 39)}...` : program.title;
  const rawSms = `Kakuma Bridge: You are eligible for ${shortTitle} (${program.blindRefCode}). ${seatsLeft} seats left. Open portal to apply. Zero fees.`;
  const smsBody = rawSms.length > 175 ? rawSms.slice(0, 175) : rawSms;

  const emailSubject = `Eligibility Match: ${program.title} (${program.blindRefCode})`;
  const emailBody = `Hello,\n\nYou qualify for "${program.title}" (${program.category}, Ref ${program.blindRefCode}).\n\nMatch: ${matchedReasons.join(' · ')}.\n\nSeats left: ${seatsLeft}/${program.targetQuota} (${program.durationWeeks} weeks). Sign in to Kakuma Bridge to apply directly. Real programs never charge M-Pesa fees.`;

  const matchReason = matchedReasons.slice(0, 3).join(' · ').slice(0, 195);

  return {
    smsBody,
    emailSubject,
    emailBody,
    matchReason: matchReason || 'Meets KCSE grade and document criteria',
  };
}

export interface ScamAnalysisResult {
  riskLevel: 'High Risk' | 'Caution' | 'Likely Safe';
  score: number;
  findings: string[];
  guidance: string;
}

export function analyzeSuspiciousMessage(
  input: string,
  lang: Language = 'en'
): ScamAnalysisResult {
  const text = input.trim();
  if (!text) {
    return {
      riskLevel: 'Caution',
      score: 0,
      findings: [
        lang === 'sw'
          ? 'Bandika SMS, WhatsApp, au kiungo hapo juu kukagua.'
          : lang === 'ar'
          ? 'الصق رسالة SMS أو واتساب أو رابطاً أعلاه لفحصه.'
          : 'Paste an SMS, WhatsApp message, or link above to check it.',
      ],
      guidance:
        lang === 'sw'
          ? 'Kagua viungo na malipo kabla ya kutuma Kitambulisho au OTP.'
          : lang === 'ar'
          ? 'افحص الروابط وطلبات الدفع قبل إرسال بطاقتك أو رمز التحقق.'
          : 'Check links and payment requests before sharing your ID or OTP.',
    };
  }

  const lower = text.toLowerCase();
  const findings: string[] = [];
  let riskPoints = 0;

  const feePatterns = [
    'mpesa',
    'm-pesa',
    'paybill',
    'till number',
    'send money',
    'registration fee',
    'processing fee',
    'kes ',
    'ksh',
    'unlock fee',
    ' facilitation',
  ];
  if (feePatterns.some((p) => lower.includes(p))) {
    riskPoints += 45;
    findings.push(
      lang === 'sw'
        ? 'Inadai malipo ya M-Pesa: Mashirika halali Kakuma hayatozi ada ya maombi.'
        : lang === 'ar'
        ? 'تطلب دفعاً عبر M-Pesa: المنظمات الموثوقة والمفوضية لا تفرض رسوم تقديم.'
        : 'Demands money or M-Pesa fee: Genuine NGOs and scholarships in Kakuma never charge fees.'
    );
  }

  const urgencyPatterns = [
    'urgent',
    'last chance',
    'expires in',
    'within 24 hours',
    'only today',
    'selected immediately',
    'claim your',
    'congratulations you won',
  ];
  if (urgencyPatterns.some((p) => lower.includes(p))) {
    riskPoints += 20;
    findings.push(
      lang === 'sw'
        ? 'Shinikizo la haraka: Matapeli huwaharakisha wanafunzi ili wasiulize shuleni.'
        : lang === 'ar'
        ? 'ضغط استعجال مصطنع: يستعجل المحتالون الطلاب دون استشارة المدرسة.'
        : 'Artificial urgency: Scammers rush graduates so they skip checking with schools.'
    );
  }

  const sensitivePatterns = [
    'otp',
    'pin',
    'password',
    'photo of your refugee id',
    'send alien card',
    'bank pin',
    'mpesa pin',
  ];
  if (sensitivePatterns.some((p) => lower.includes(p))) {
    riskPoints += 35;
    findings.push(
      lang === 'sw'
        ? 'Inaomba PIN, OTP, au picha ya kitambulisho kwenye chat: Usitume kwa namba zisizothibitishwa.'
        : lang === 'ar'
        ? 'تطلب PIN أو OTP أو صور الهوية عبر الدردشة: لا ترسلها لأرقام غير موثوقة.'
        : 'Asks for PINs, OTP codes, or ID photos over chat: Never send these to unverified numbers.'
    );
  }

  const shadyLinkPatterns = [
    'bit.ly',
    'tinyurl',
    '.blogspot.',
    '.wordpress.',
    'forms.gle/',
    'wa.me/',
    't.me/',
    'ngrok',
    'unhcr-grant',
    'dafi-apply',
    'free-scholarship',
  ];
  if (shadyLinkPatterns.some((p) => lower.includes(p))) {
    riskPoints += 25;
    findings.push(
      lang === 'sw'
        ? 'Kiungo kifupi au bandia: Viungo kama bit.ly au blogspot mara nyingi huiba data.'
        : lang === 'ar'
        ? 'رابط مختصر أو مشبوه: روابط bit.ly أو blogspot تُستخدم غالباً لسرقة البيانات.'
        : 'Shortened or lookalike link: URLs like bit.ly or blogspot often harvest phone numbers and IDs.'
    );
  }

  if (lower.includes('@gmail.com') || lower.includes('@yahoo.com')) {
    if (lower.includes('unhcr') || lower.includes('scholarship') || lower.includes('resettlement')) {
      riskPoints += 25;
      findings.push(
        lang === 'sw'
          ? 'Dai rasmi kwa Gmail/Yahoo: Mashirika halali hayatumi ufadhili kupitia Gmail binafsi.'
          : lang === 'ar'
          ? 'ادعاء جهة رسمية ببريد Gmail/Yahoo: الجهات الرسمية لا ترسل منحاً من بريد شخصي.'
          : 'Official claim from Gmail/Yahoo: Verified agencies do not send offers from personal accounts.'
      );
    }
  }

  if (findings.length === 0) {
    findings.push(
      lang === 'sw'
        ? 'Hakuna dalili za kudai pesa, wizi wa OTP, au viungo bandia.'
        : lang === 'ar'
        ? 'لا مؤشرات لطلب المال أو سرقة رموز التحقق أو روابط مزيفة.'
        : 'No fee demands, OTP theft, or lookalike URLs detected.'
    );
    findings.push(
      lang === 'sw'
        ? 'Thibitisha kumbukumbu ndani ya Kakuma Bridge au ofisi ya shule kabla ya kutuma hati.'
        : lang === 'ar'
        ? 'تحقق من الرمز داخل جسر كاكوما أو عبر مرشد المدرسة قبل إرسال وثائقك.'
        : 'Verify the reference code in Kakuma Bridge or with your school counselor before sharing documents.'
    );
    return {
      riskLevel: 'Likely Safe',
      score: 10,
      findings,
      guidance:
        lang === 'sw'
          ? 'Omba ndani ya lango rasmi lililothibitishwa pekee.'
          : lang === 'ar'
          ? 'قدّم عبر البوابة الرسمية الموثقة فقط.'
          : 'Apply only inside an official verified portal.',
    };
  }

  const capped = Math.min(100, riskPoints);
  if (capped >= 45) {
    return {
      riskLevel: 'High Risk',
      score: capped,
      findings,
      guidance:
        lang === 'sw'
          ? 'USILIPE pesa, usibofye kiungo, wala usitume hati. Zuia mtumaji.'
          : lang === 'ar'
          ? 'لا تدفع مالاً ولا تفتح الرابط ولا ترسل وثائق. احظر المرسل.'
          : 'Do not pay, click links, or send documents. Block the sender.',
    };
  }

  return {
    riskLevel: 'Caution',
    score: capped,
    findings,
    guidance:
      lang === 'sw'
        ? 'Thibitisha na ofisi ya taaluma shuleni au Kakuma Bridge kabla ya kujibu.'
        : lang === 'ar'
        ? 'تحقق عبر التوجيه المدرسي أو جسر كاكوما قبل الرد.'
        : 'Verify with your school office or Kakuma Bridge before replying.',
  };
}
