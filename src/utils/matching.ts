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
  const emailBody = `Hello,\n\nBased on your Kakuma Bridge profile, you qualify for "${program.title}" (${program.category}, Ref ${program.blindRefCode}).\n\nWhy you matched: ${matchedReasons.join(' · ')}.\n\nSeats remaining: ${seatsLeft} of ${program.targetQuota} (${program.durationWeeks} weeks). Sign in to Kakuma Bridge to submit your application directly. Partner identity remains protected until shortlisting. Remember: Legitimate programs never ask for M-Pesa registration fees.`;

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
          ? 'Bandika ujumbe wa SMS, WhatsApp, au kiungo cha ufadhili hapo juu kukagua.'
          : lang === 'ar'
          ? 'الصق رسالة SMS أو واتساب أو رابط منحة أعلاه لفحصه.'
          : 'Paste an SMS, WhatsApp message, or scholarship link above to inspect it.',
      ],
      guidance:
        lang === 'sw'
          ? 'Kagua viungo na maombi ya malipo kabla ya kutuma Kitambulisho cha Mkimbizi au OTP.'
          : lang === 'ar'
          ? 'افحص دائماً الروابط وطلبات الدفع قبل مشاركة بطاقة اللاجئ أو رمز التحقق.'
          : 'Always inspect links and payment requests before sharing your Refugee ID or phone OTP.',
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
        ? 'Inadai pesa au malipo ya M-Pesa: Mashirika halali, UNHCR, na ufadhili Kakuma HAZITOZI ada ya maombi.'
        : lang === 'ar'
        ? 'تطلب مالاً أو دفعاً عبر M-Pesa: المنظمات الموثوقة والمفوضية لا تفرض أبداً رسوم تقديم.'
        : 'Requests money or M-Pesa payment: Genuine NGOs, UNHCR, and scholarship programs in Kakuma NEVER charge application or processing fees.'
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
        ? 'Shinikizo bandia la haraka: Matapeli huwaharakisha wahitimu ili watume hati bila kuuliza walimu au ofisi za kambi.'
        : lang === 'ar'
        ? 'ضغط استعجال مصطنع: يستعجل المحتالون الخريجين لإرسال وثائقهم دون استشارة المعلمين أو مكاتب المخيم.'
        : 'Artificial urgency pressure: Scammers rush Form Four graduates so they submit documents without checking with teachers or camp offices.'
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
        ? 'Inaomba namba za siri au picha ya kitambulisho kwenye chat: Usiwahi kutuma PIN ya M-Pesa, OTP, au picha za kitambulisho kwa namba zisizothibitishwa.'
        : lang === 'ar'
        ? 'تطلب بيانات سرية أو صور وثائق عبر الدردشة: لا ترسل أبداً رموز OTP أو PIN أو صور الهوية لأرقام غير موثوقة.'
        : 'Requests sensitive credentials or ID photos over chat: Never send M-Pesa PINs, OTP codes, or ID photos to unverified WhatsApp numbers.'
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
        ? 'Kiungo kifupi au kisichothibitishwa kimegunduliwa: Viungo kama bit.ly au blogspot mara nyingi huiba namba za simu na vitambulisho.'
        : lang === 'ar'
        ? 'تم رصد رابط مختصر أو غير موثق: الروابط المشبوهة مثل bit.ly أو blogspot تُستخدم غالباً لسرقة أرقام الطلاب ووثائقهم.'
        : 'Unverified or shortened link detected: Lookalike URLs (blogspot, bit.ly, random WhatsApp links) often harvest graduate phone numbers and ID scans.'
    );
  }

  if (lower.includes('@gmail.com') || lower.includes('@yahoo.com')) {
    if (lower.includes('unhcr') || lower.includes('scholarship') || lower.includes('resettlement')) {
      riskPoints += 25;
      findings.push(
        lang === 'sw'
          ? 'Dai la shirika rasmi likitumia anwani ya Gmail/Yahoo: Mashirika halali hayatumi ofa za ufadhili kupitia Gmail binafsi.'
          : lang === 'ar'
          ? 'ادعاء جهة رسمية باستخدام بريد Gmail/Yahoo مجاني: الجهات الإنسانية لا ترسل عروض المنح من بريد شخصي.'
          : 'Official agency claim paired with a free Gmail/Yahoo address: Verified humanitarian agencies do not send official scholarship offers from personal Gmail accounts.'
      );
    }
  }

  if (findings.length === 0) {
    findings.push(
      lang === 'sw'
        ? 'Hakuna dalili za kawaida za kudai pesa, wizi wa OTP, au viungo bandia zilizogunduliwa hapa.'
        : lang === 'ar'
        ? 'لم يتم رصد مؤشرات شائعة لطلب المال أو سرقة رموز التحقق أو الروابط المزيفة في هذا النص.'
        : 'No common fee-demand, OTP-theft, or lookalike URL indicators were detected in this snippet.'
    );
    findings.push(
      lang === 'sw'
        ? 'Bado hakikisha namba ya kumbukumbu moja kwa moja ndani ya Kakuma Bridge au kupitia mshauri wa taaluma shuleni.'
        : lang === 'ar'
        ? 'مع ذلك، تحقق دائماً من الرمز المرجعي داخل منصة جسر كاكوما أو عبر مرشد المدرسة قبل مشاركة وثائقك.'
        : 'Still verify the reference code directly inside Kakuma Bridge or with your school career counselor before sharing documents.'
    );
    return {
      riskLevel: 'Likely Safe',
      score: 10,
      findings,
      guidance:
        lang === 'sw'
          ? 'Hakikisha maombi yanafanyika ndani ya lango rasmi lililothibitishwa badala ya gumzo lisilojulikana.'
          : lang === 'ar'
          ? 'تأكد أن التقديم يتم عبر البوابة الرسمية الموثقة وليس عبر محادثة مجهولة.'
          : 'Check that any application takes place inside an official verified portal rather than an unknown chat thread.',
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
          ? 'USILIPE pesa yoyote, usibofye kiungo, wala usitume hati. Zuia mtumaji na waonye wanafunzi wenzako.'
          : lang === 'ar'
          ? 'لا تدفع أي مال، ولا تضغط على الرابط، ولا ترسل أي وثائق. احظر المرسل وحذّر زملاءك.'
          : 'Do NOT pay any money, click the link, or send documents. Block the sender and warn classmates.',
    };
  }

  return {
    riskLevel: 'Caution',
    score: capped,
    findings,
    guidance:
      lang === 'sw'
        ? 'Thibitisha kwa uhuru kupitia ofisi ya taaluma ya shule yako au Kakuma Bridge kabla ya kujibu.'
        : lang === 'ar'
        ? 'تحقق بشكل مستقل عبر مكتب التوجيه المدرسي أو جسر كاكوما قبل الرد.'
        : 'Verify independently through your secondary school career office or Kakuma Bridge before replying.',
  };
}
