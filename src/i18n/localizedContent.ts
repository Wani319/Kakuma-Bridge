import {
  ACCREDITED_OPPORTUNITIES,
  type AccreditedOpportunity,
} from '../data/accreditedOpportunities';
import {
  DIGITAL_SKILL_MODULES,
  SCAM_SCENARIOS,
  type ScamScenario,
  type SkillModule,
} from '../data/curriculum';
import type { Language } from './I18nContext';

type AccreditedOverride = Partial<
  Pick<
    AccreditedOpportunity,
    | 'title'
    | 'provider'
    | 'accreditation'
    | 'gradeNote'
    | 'ageRule'
    | 'campAccess'
    | 'coverage'
    | 'requiredDocuments'
    | 'officialVerifyGuide'
  >
>;

const ACCREDITED_LOCALIZED: Record<'sw' | 'ar', Record<string, AccreditedOverride>> = {
  sw: {
    'opp-dafi-kenya': {
      title: 'Ufadhili wa DAFI (Shahada na Diploma)',
      provider: 'UNHCR na Windle International Kenya (WIK)',
      accreditation: 'UNHCR / Vyuo Vikuu vya Kenya',
      gradeNote: 'Shahada: C+ (Wasichana) / B- (Wavulana). Diploma: C (Was.) / C+ (Wav.). TVET: C-.',
      ageRule: 'Miaka 28 au chini',
      campAccess: 'Kakuma na Dadaab (Vyuo vya Kenya)',
      coverage: 'Ada kamili, posho ya maisha, vitabu na usaidizi',
      requiredDocuments: [
        'Kitambulisho cha Mkimbizi (GoK), Alien Card, au usajili wa UNHCR',
        'Cheti cha KCSE / Result Slip na Leaving Certificate',
        'Barua ya udahili au maombi ya chuo (ikiwa ipo)',
      ],
      officialVerifyGuide: 'Thibitisha ofisi za WIK Kakuma au tovuti ya UNHCR DAFI. Hakuna ada.',
    },
    'opp-wusc-srp': {
      title: 'Mpango wa Wakimbizi wa WUSC (SRP)',
      provider: 'World University Service of Canada (WUSC)',
      accreditation: 'Vyuo Vikuu vya Kanada (Makazi + Shahada)',
      gradeNote: 'KCSE ya chini B- (Was.) / B+ (Wav.), na Kiingereza au Kifaransa kizuri.',
      ageRule: 'Miaka 18–25 (asiye na ndoa)',
      campAccess: 'Kakuma na Dadaab',
      coverage: 'Ufadhili wa mwaka wa kwanza, udhamini kwenda Kanada na usaidizi',
      requiredDocuments: [
        'Usajili wa UNHCR na Kitambulisho cha Mkimbizi (GoK)',
        'Cheti cha KCSE / Result Slip na Leaving Certificate',
        'Ukaazi wa ukimbizi Kenya kwa angalau miaka 3',
      ],
      officialVerifyGuide: 'Fuatilia mbao za WUSC Kenya / UNHCR Kakuma. Usimlipe yeyote.',
    },
    'opp-mastercard-kenya': {
      title: 'Mpango wa Mastercard Foundation (Kenya)',
      provider: 'USIU-Africa na Chuo Kikuu cha Nairobi',
      accreditation: 'Vyuo Vilivyoidhinishwa na CUE Kenya',
      gradeNote: 'KCSE C+ kwa shahada (B- kwa STEM/Afya). Wakimbizi hadi miaka 32.',
      ageRule: 'Hadi miaka 32',
      campAccess: 'Wakimbizi wa Kakuma na vijana wa Kenya',
      coverage: 'Ada kamili, malazi, posho, kompyuta mpakato, bima na ushauri',
      requiredDocuments: [
        'Kitambulisho cha Mkimbizi au Cheti cha Utambulisho',
        'Cheti cha KCSE / Result Slip (au ulinganisho wa KNQA)',
        'Uthibitisho wa uhitaji na uongozi wa jamii',
      ],
      officialVerifyGuide: 'Omba kupitia tovuti rasmi za USIU-Africa au UoN pekee.',
    },
    'opp-kepler-snhu': {
      title: 'Kepler Kakuma na Shahada ya SNHU GEM',
      provider: 'Kepler & Southern New Hampshire University (SNHU)',
      accreditation: 'Shahada za Marekani (NECHE)',
      gradeNote: 'Kuhitimu sekondari (KCSE C-) na kufaulu mtihani wa kujiunga wa Kepler.',
      ageRule: 'Miaka 18+',
      campAccess: 'Kakuma na Kalobeyei',
      coverage: 'Shahada za Usimamizi, Afya na Mawasiliano ndani ya kambi',
      requiredDocuments: [
        'Manifest ya UNHCR / Kitambulisho cha Mkimbizi au Taifa',
        'Cheti cha sekondari / KCSE slip',
        'Tathmini ya utayari ya Kepler',
      ],
      officialVerifyGuide: 'Omba kupitia timu ya Kepler Kakuma au kepler.org. Kamilisha Moduli 01–03.',
    },
    'opp-donbosco-technical': {
      title: 'Don Bosco Kakuma — ICT, Umeme na Uhazili',
      provider: 'Taasisi ya Ufundi Don Bosco Kakuma',
      accreditation: 'Vyeti vya KNEC na NITA',
      gradeNote: 'Kidato cha Nne (D- na kuendelea) na Kiingereza cha msingi.',
      ageRule: 'Miaka 16–30',
      campAccess: 'Kakuma na Jamii Wenyeji',
      coverage: 'Mafunzo ya Umeme, ICT na Usimamizi wa Ofisi',
      requiredDocuments: [
        'Kadi ya KASI / Manifest au Kitambulisho cha Taifa',
        'Matokeo ya KCSE au Leaving Certificate',
      ],
      officialVerifyGuide: 'Jiandikishe ana kwa ana Don Bosco Kakuma au donboscokakuma.org.',
    },
    'opp-donbosco-artisan': {
      title: 'Don Bosco Kakuma — Sola, Uchomeleaji, Bomba na Uashi',
      provider: 'Taasisi ya Ufundi Don Bosco Kakuma',
      accreditation: 'Mtihani wa NITA (Daraja III–I)',
      gradeNote: 'Wazi kwa wahitimu wote (D, D-, E). Hulenga uwezo wa vitendo.',
      ageRule: 'Miaka 16+',
      campAccess: 'Kakuma 1–4 na Kalobeyei',
      coverage: 'Karakana za Sola PV, Uchomeleaji, Mabomba, Useremala na Ushonaji',
      requiredDocuments: [
        'Manifest / Kadi ya KASI au Kitambulisho cha Taifa',
        'Ukaguzi wa msingi wa kusoma (bila kikwazo cha KCSE)',
      ],
      officialVerifyGuide: 'Tembelea dawati la udahili la Don Bosco Kakuma moja kwa moja.',
    },
    'opp-learning-lions': {
      title: 'Learning Lions — Kambi ya ICT & Kazi Mtandaoni',
      provider: 'Learning Lions (Kakuma / Turkana)',
      accreditation: 'Ujuzi wa Kidijitali na Kazi Huru',
      gradeNote: 'Hakuna kikwazo cha KCSE—mchujo huzingatia ari na utatuzi wa matatizo.',
      ageRule: 'Miaka 18–30',
      campAccess: 'Kakuma, Kalobeyei na Turkana',
      coverage: 'Mafunzo ya bure ya usanifu picha, wavuti, uhuishaji na kazi mtandaoni',
      requiredDocuments: [
        'Kitambulisho cha Mkimbizi / Manifest au Taifa',
        'Tathmini ya Mobile LEAP',
      ],
      officialVerifyGuide: 'Omba kupitia learninglions.org. Kamilisha Moduli 01 na 03 kwanza.',
    },
    'opp-jrs-bridging': {
      title: 'JRS Kakuma — Maisha, Lugha na Daraja la Kidijitali',
      provider: 'Jesuit Refugee Service (JRS) Kenya',
      accreditation: 'Cheti cha Jamii na Daraja la JRS',
      gradeNote: 'Wazi kwa alama zote, hata wasio na hati za kusafiria.',
      ageRule: 'Miaka 17+',
      campAccess: 'Vituo vya Kakuma 1–4 na Kalobeyei',
      coverage: 'Kozi fupi za bure za kompyuta, Kiingereza, ushonaji na maisha',
      requiredDocuments: [
        'Usajili wa UNHCR / Kitambulisho cha Mkimbizi au Manifest',
        'Cheti cha Shule / KCSE Slip (ikiwa kipo)',
      ],
      officialVerifyGuide: 'Wasiliana na dawati la JRS Kakuma au Kalobeyei. Bure 100%.',
    },
  },
  ar: {
    'opp-dafi-kenya': {
      title: 'منحة DAFI الجامعية (البكالوريوس والدبلوم)',
      provider: 'المفوضية (UNHCR) وويندل الدولية كينيا',
      accreditation: 'المفوضية / الجامعات الكينية المعتمدة',
      gradeNote: 'البكالوريوس: C+ (إناث) / B- (ذكور). الدبلوم: C (إناث) / C+ (ذكور). TVET: C-.',
      ageRule: '28 سنة أو أقل',
      campAccess: 'كاكوما وداداب (الجامعات الكينية)',
      coverage: 'الرسوم الدراسية، المعيشة، الكتب والدعم الأكاديمي',
      requiredDocuments: [
        'بطاقة اللاجئ (GoK) أو بطاقة الأجنبي أو تسجيل المفوضية',
        'كشف درجات KCSE وشهادة المغادرة المدرسية',
        'خطاب قبول أو إثبات تقديم جامعي (إن توفر)',
      ],
      officialVerifyGuide: 'تحقق عبر مكاتب WIK في كاكوما أو بوابة UNHCR DAFI. بدون رسوم.',
    },
    'opp-wusc-srp': {
      title: 'برنامج WUSC للطلاب اللاجئين (SRP)',
      provider: 'الخدمة الجامعية العالمية الكندية (WUSC)',
      accreditation: 'جامعات كندا (إعادة توطين + شهادة)',
      gradeNote: 'أدنى KCSE: B- (إناث) / B+ (ذكور) مع إتقان الإنجليزية أو الفرنسية.',
      ageRule: '18–25 سنة (أعزب)',
      campAccess: 'كاكوما وداداب',
      coverage: 'تمويل السنة الأولى، كفالة السفر لكندا ودعم جامعي',
      requiredDocuments: [
        'إثبات تسجيل المفوضية وبطاقة لاجئ كينية',
        'كشف KCSE وشهادة المغادرة الثانوية',
        'إقامة لاجئ متواصلة 3 سنوات في كينيا',
      ],
      officialVerifyGuide: 'تابع لوحات WUSC كينيا / UNHCR كاكوما سنوياً. لا تدفع لأي وسيط.',
    },
    'opp-mastercard-kenya': {
      title: 'برنامج منح مؤسسة ماستركارد (كينيا)',
      provider: 'جامعة USIU-Africa وجامعة نيروبي',
      accreditation: 'جامعات معتمدة من CUE كينيا',
      gradeNote: 'أدنى KCSE C+ (أو B- للعلوم والصحة). اللاجئون حتى عمر 32 سنة.',
      ageRule: 'حتى 32 سنة',
      campAccess: 'لاجئو كاكوما والشباب الكيني',
      coverage: 'الرسوم، السكن، راتب شهري، حاسوب، تأمين صحي وإرشاد',
      requiredDocuments: [
        'بطاقة اللاجئ أو شهادة إثبات رسمية',
        'كشف KCSE (أو معادلة KNQA)',
        'إثبات الحاجة المالية والقيادة المجتمعية',
      ],
      officialVerifyGuide: 'قدّم عبر بوابات USIU-Africa أو جامعة نيروبي الرسمية فقط.',
    },
    'opp-kepler-snhu': {
      title: 'مسار كيبلر كاكوما وشهادة SNHU GEM',
      provider: 'كيبلر وجامعة SNHU',
      accreditation: 'شهادات أمريكية معتمدة (NECHE)',
      gradeNote: 'إتمام الثانوية (عادة KCSE C-) واجتياز اختبار قبول كيبلر.',
      ageRule: '18 سنة فأكثر',
      campAccess: 'كاكوما وكالوبيي',
      coverage: 'شهادات أمريكية في الإدارة والرعاية الصحية داخل المخيم',
      requiredDocuments: [
        'كشف المفوضية / بطاقة اللاجئ أو الهوية الوطنية',
        'شهادة الثانوية / كشف KCSE',
        'تقييم القبول في كيبلر',
      ],
      officialVerifyGuide: 'قدّم عبر فريق كيبلر كاكوما أو kepler.org. أكمل الوحدات 01–03 أولاً.',
    },
    'opp-donbosco-technical': {
      title: 'دون بوسكو كاكوما — تقنية المعلومات والكهرباء والسكرتارية',
      provider: 'معهد دون بوسكو التقني كاكوما',
      accreditation: 'شهادات KNEC و NITA الوطنية',
      gradeNote: 'إتمام الثانوية (D- فأعلى) وإلمام أساسي بالإنجليزية.',
      ageRule: '16–30 سنة',
      campAccess: 'كاكوما والمجتمع المضيف',
      coverage: 'تدريب معتمد في الكهرباء وتقنية المعلومات وإدارة المكاتب',
      requiredDocuments: [
        'بطاقة KASI / الكشف أو الهوية الوطنية',
        'كشف KCSE أو شهادة المغادرة',
      ],
      officialVerifyGuide: 'سجّل حضورياً في دون بوسكو كاكوما أو عبر donboscokakuma.org.',
    },
    'opp-donbosco-artisan': {
      title: 'دون بوسكو كاكوما — الطاقة الشمسية واللحام والسباكة والبناء',
      provider: 'معهد دون بوسكو التقني كاكوما',
      accreditation: 'اختبار NITA (الدرجات III–I)',
      gradeNote: 'مفتوح لجميع الدرجات (D و D- و E). يركز على المهارة العملية.',
      ageRule: '16 سنة فأكثر',
      campAccess: 'كاكوما 1–4 وكالوبيي',
      coverage: 'ورش عملية في الطاقة الشمسية واللحام والسباكة والنجارة والخياطة',
      requiredDocuments: [
        'كشف المفوضية / بطاقة KASI أو الهوية',
        'تقييم قراءة أساسي (دون شرط معدل KCSE)',
      ],
      officialVerifyGuide: 'زر مكتب القبول في دون بوسكو كاكوما مباشرة.',
    },
    'opp-learning-lions': {
      title: 'ليرنينغ لاينز — معسكر تقنية المعلومات والعمل الحر',
      provider: 'Learning Lions (كاكوما / توركانا)',
      accreditation: 'مهارات رقمية وجاهزية العمل الحر',
      gradeNote: 'لا يشترط معدل KCSE—التركيز على الشغف وحل المشكلات.',
      ageRule: '18–30 سنة',
      campAccess: 'كاكوما وكالوبيي وتوركانا',
      coverage: 'معسكر مجاني للتصميم الجرافيكي والويب والرسوم والعمل الحر',
      requiredDocuments: [
        'بطاقة اللاجئ / الكشف أو الهوية الوطنية',
        'تقييم Mobile LEAP لحل المشكلات',
      ],
      officialVerifyGuide: 'قدّم عبر learninglions.org. أكمل الوحدتين 01 و03 أولاً.',
    },
    'opp-jrs-bridging': {
      title: 'JRS كاكوما — سبل العيش واللغات والتأهيل الرقمي',
      provider: 'خدمة اللاجئين اليسوعية (JRS) كينيا',
      accreditation: 'شهادة JRS المجتمعية والتأهيلية',
      gradeNote: 'شامل لجميع درجات الثانوية، ويدعم من تنقصهم وثائق السفر.',
      ageRule: '17 سنة فأكثر',
      campAccess: 'مراكز كاكوما 1–4 وكالوبيي',
      coverage: 'دورات قصيرة مجانية في الحاسوب والإنجليزية والخياطة',
      requiredDocuments: [
        'تسجيل المفوضية / بطاقة اللاجئ أو الكشف',
        'شهادة المدرسة أو كشف KCSE (إن توفر)',
      ],
      officialVerifyGuide: 'تواصل مع مكاتب JRS في كاكوما أو كالوبيي. مجاناً 100%.',
    },
  },
};

export function getLocalizedAccreditedOpportunities(lang: Language): AccreditedOpportunity[] {
  if (lang === 'en') return ACCREDITED_OPPORTUNITIES;
  const overrides = ACCREDITED_LOCALIZED[lang];
  return ACCREDITED_OPPORTUNITIES.map((opp) => ({
    ...opp,
    ...(overrides[opp.id] || {}),
  }));
}

const MODULES_LOCALIZED: Record<'sw' | 'ar', Record<string, Partial<SkillModule>>> = {
  sw: {
    'mod-workspace-basics': {
      title: 'Ujuzi wa Kompyuta na Simu kwa Kazi',
      outcome: 'Panga faili, andika barua pepe rasmi, na tumia nyaraka mtandaoni.',
      lessons: [
        {
          heading: 'Kupa Majina Faili na Kuhifadhi PDF',
          body: 'Badilisha majina ya vyeti (mf. "Amina_Hassan_KCSE_Slip_2025.pdf") badala ya "IMG_20260412.jpg". Hifadhi nakala moja kwenye simu na nyingine mtandaoni.',
          practicalTip: 'Changanua nyaraka mchana ili kuepuka vivuli.',
        },
        {
          heading: 'Barua Pepe Rasmi ya Maombi',
          body: 'Weka Mada wazi ("Maombi ya Sola — #KB-402"), salamu, na mistari 3–4 inayotaja daraja la KCSE na PDF zilizoambatanishwa.',
          practicalTip: 'Jitumie jaribio kwanza unapopakia PDF kwenye mtandao wa polepole.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Jina bora la faili unapopakia cheti cha KCSE?',
          options: [
            'WhatsApp Image 2026-03-01 at 10.22.jpg',
            'Peter_Deng_KCSE_Result_Slip.pdf',
            'doc1_final_final.jpg',
          ],
          correctIndex: 1,
          explanation: 'Faili za PDF zenye jina kamili huzuia kupotea au kukataliwa.',
        },
        {
          id: 'q2',
          question: 'Nini kiwekwe kwenye Mada (Subject) ya barua pepe?',
          options: [
            'Habari tafadhali nisaidie',
            'Jina la Programu na Namba ya Kumbukumbu',
            'PIN ya simu na M-Pesa',
          ],
          correctIndex: 1,
          explanation: 'Jina la programu na kumbukumbu husaidia waratibu kupanga maombi haraka.',
        },
      ],
    },
    'mod-document-readiness': {
      title: 'Mpango wa Taaluma na Utayari wa Hati',
      outcome: 'Linganisha daraja la KCSE na kozi za daraja na uandae CV ya mhitimu.',
      lessons: [
        {
          heading: 'Kila Daraja la KCSE Lina Hatua ya Mbele',
          body: 'C-, D+, D, au D- haimalizi ndoto yako. Vyeti vya ufundi na kozi za wiki 12 hugeuza bidii kuwa kipato halali.',
          practicalTip: 'Huna pasipoti bado? Chagua kozi za ndani ya kambi au mtandaoni kwanza.',
        },
        {
          heading: 'CV ya Ukurasa Mmoja ya Mhitimu',
          body: 'Onyesha uongozi shuleni, kujitolea kambini, lugha unazozungumza, na moduli za kidijitali ulizokamilisha.',
          practicalTip: 'Weka mdhamini mwaminifu kama mwalimu mkuu au kiongozi wa vijana.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Hatua bora ukiwa na D+ bila Hati ya Kusafiria?',
          options: [
            'Kukata tamaa na kuacha masomo',
            'Kumlipa dalali KES 3,000 kwa ufadhili',
            'Kujiunga na kozi ya ndani au mtandaoni inayokubali Kitambulisho cha Mkimbizi au KCSE',
          ],
          correctIndex: 2,
          explanation: 'Kozi za daraja na ufundi hujenga ujuzi bila kuhitaji hati za kusafiria.',
        },
        {
          id: 'q2',
          question: 'Nini huimarisha CV bila uzoefu wa ajira?',
          options: [
            'Uongozi shuleni, kujitolea, na uwezo wa lugha nyingi',
            'Kuiga shahada ya mtu mwingine',
            'Kuacha namba ya simu wazi',
          ],
          correctIndex: 0,
          explanation: 'Lugha nyingi, kujitolea, na moduli huonyesha uaminifu kwa wadau.',
        },
      ],
    },
    'mod-data-spreadsheets': {
      title: 'Misingi ya Majedwali na Data',
      outcome: 'Tumia majedwali safi na kanuni za msingi kwa kliniki, timu za sola, na kazi za mtandaoni.',
      lessons: [
        {
          heading: 'Kwa Nini Usafi wa Data Ni Muhimu',
          body: 'Kliniki na timu za sola hufuatilia vifaa kwa majedwali. Tumia tarehe za YYYY-MM-DD na thamani moja kwa kila kisanduku.',
          practicalTip: 'Usiweke maandishi kwenye safu za namba—andika "25" pekee.',
        },
        {
          heading: 'Kanuni Muhimu: SUM, AVERAGE, COUNTIF',
          body: 'Tumia =SUM(B2:B30) kujumlisha mahudhurio au =COUNTIF(C2:C50, "Eligible") kuhesabu wanaostahili.',
          practicalTip: 'Hakiki safu ili mstari wa kichwa usijumlishwe.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Kwa nini uandike "19" badala ya "miaka 19" kwenye safu ya Umri?',
          options: [
            'Kanuni kama AVERAGE hufanya kazi kwenye namba halisi pekee',
            'Herufi huharibu kibodi',
            'Namba hutumia betri kidogo',
          ],
          correctIndex: 0,
          explanation: 'Namba halisi huruhusu majedwali kufanya hesabu, kuchuja, na kupanga.',
        },
        {
          id: 'q2',
          question: 'Kanuni ipi huhesabu safu katika C2:C20 zenye neno "Eligible"?',
          options: ['=SUM(C2:C20)', '=COUNTIF(C2:C20, "Eligible")', '=MULTIPLY(C2:C20)'],
          correctIndex: 1,
          explanation: 'COUNTIF huhesabu visanduku vinavyolingana na sharti uliloweka.',
        },
      ],
    },
    'mod-mobile-ledger': {
      title: 'Fedha za Simu na Daftari la Biashara',
      outcome: 'Fuatilia mapato ya kila siku, epuka mikopo hatari, na linda pochi ya simu.',
      lessons: [
        {
          heading: 'Tenganisha Fedha Binafsi na Mtaji',
          body: 'Kuchanganya matumizi ya nyumbani na mtaji huua biashara ndogo mapema. Rekodi pesa inayoingia na kutoka kila siku.',
          practicalTip: 'Andika msimbo wa M-Pesa kwa kila mauzo au malipo.',
        },
        {
          heading: 'Usalama Kamili wa Pochi ya Simu',
          body: 'Usiwahi kumpa mtu PIN yako ya M-Pesa au msimbo wa SMS. Posho halali haziombi OTP.',
          practicalTip: 'Weka kufuli la SIM PIN kwenye mipangilio ya simu.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Mpigaji simu anaomba msimbo wa tarakimu 4 wa SMS akutume posho. Ufanye nini?',
          options: [
            'Soma msimbo haraka',
            'Kata simu na usishiriki OTP au PIN kamwe',
            'Tuma picha ya Kitambulisho cha Mkimbizi',
          ],
          correctIndex: 1,
          explanation: 'Kushiriki msimbo wa SMS huruhusu matapeli kuiba pochi au laini yako.',
        },
        {
          id: 'q2',
          question: 'Tabia salama zaidi kwa biashara ndogo ya vijana?',
          options: [
            'Tenganisha mtaji na matumizi binafsi na urekodi kila siku',
            'Tumia mapato yote kabla ya kuhesabu faida',
            'Shiriki PIN yako na marafiki',
          ],
          correctIndex: 0,
          explanation: 'Kutenganisha mtaji huhakikisha unanunua mzigo mpya na kupima faida.',
        },
      ],
    },
  },
  ar: {
    'mod-workspace-basics': {
      title: 'مهارات الحاسوب والهاتف للعمل',
      outcome: 'تنظيم ملفات الدراسة، وكتابة بريد رسمي، وإدارة الوثائق مع الإنترنت البطيء.',
      lessons: [
        {
          heading: 'تسمية الملفات وحفظها كـ PDF',
          body: 'أعد تسمية كشوفاتك بوضوح (مثل "Amina_Hassan_KCSE_Slip_2025.pdf") بدلاً من "IMG_20260412.jpg". احفظ نسخة محلية وأخرى سحابية بكلمة مرور.',
          practicalTip: 'استخدم تطبيق مسح ضوئي في ضوء النهار لتجنب الظلال.',
        },
        {
          heading: 'كتابة بريد تقديم رسمي',
          body: 'اكتب موضوعاً واضحاً ("تأهيل الطاقة الشمسية — #KB-402")، وتحية مهذبة، و3–4 أسطر تذكر درجتك والملفات المرفقة.',
          practicalTip: 'أرسل الملفات الكبيرة لنفسك أولاً على الشبكة البطيئة.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'أفضل اسم ملف عند رفع شهادة KCSE؟',
          options: [
            'WhatsApp Image 2026-03-01 at 10.22.jpg',
            'Peter_Deng_KCSE_Result_Slip.pdf',
            'doc1_final_final.jpg',
          ],
          correctIndex: 1,
          explanation: 'ملفات PDF بالاسم الكامل تمنع ضياع الوثائق عند المراجعة.',
        },
        {
          id: 'q2',
          question: 'ماذا تضع في خانة الموضوع لبريد التقديم؟',
          options: [
            'مرحباً أرجو مساعدتي',
            'اسم البرنامج والرمز المرجعي',
            'الرقم السري للهاتف وM-Pesa',
          ],
          correctIndex: 1,
          explanation: 'اسم البرنامج والرمز يساعدان المنسقين على فرز الطلبات بسرعة.',
        },
      ],
    },
    'mod-document-readiness': {
      title: 'تخطيط المسار وجاهزية الوثائق',
      outcome: 'ربط درجة KCSE بمسار تأهيلي مناسب وكتابة سيرة ذاتية دون خبرة عمل سابقة.',
      lessons: [
        {
          heading: 'لكل درجة KCSE خطوة تالية',
          body: 'C- أو D+ أو D أو D- لا تنهي مستقبلك. شهادات الحرف ودورات الـ 12 أسبوعاً تحوّل الجهد إلى دخل مستقر.',
          practicalTip: 'لا تملك جواز سفر؟ ركّز على الدورات داخل المخيم أو عن بُعد أولاً.',
        },
        {
          heading: 'سيرة ذاتية من صفحة واحدة',
          body: 'أبرز قيادتك المدرسية والتطوع بالمخيم واللغات التي تتقنها والوحدات الرقمية المكتملة.',
          practicalTip: 'أضف معرّفاً موثوقاً مثل مدير المدرسة أو قائد الشباب.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'أفضل خطوة بدرجة D+ دون وثيقة سفر؟',
          options: [
            'ترك الدراسة',
            'دفع 3,000 شلن لسمسار لمنحة',
            'الانضمام لدورة محلية أو عن بُعد تقبل بطاقة اللاجئ أو KCSE',
          ],
          correctIndex: 2,
          explanation: 'دورات التأهيل والمهن المحلية تبني مهارات معتمدة دون وثائق سفر.',
        },
        {
          id: 'q2',
          question: 'ما يميز السيرة الذاتية دون عمل مأجور؟',
          options: [
            'القيادة المدرسية والتطوع وتعدد اللغات',
            'نسخ شهادة جامعية لغيرك',
            'ترك رقم الهاتف فارغاً',
          ],
          correctIndex: 0,
          explanation: 'اللغات والتطوع والوحدات الرقمية تثبت الجدية للشركاء.',
        },
      ],
    },
    'mod-data-spreadsheets': {
      title: 'أساسيات الجداول والبيانات',
      outcome: 'استخدام جداول منظمة ومعادلات بسيطة مطلوبة في العيادات وفرق الطاقة.',
      lessons: [
        {
          heading: 'أهمية البيانات النظيفة',
          body: 'تتابع العيادات وفرق الطاقة المخزون عبر الجداول. استخدم صيغة تاريخ موحدة (YYYY-MM-DD) وقيمة واحدة بكل خلية.',
          practicalTip: 'لا تضع نصوصاً في أعمدة الأرقام—اكتب "25" فقط لتعمل المعادلات.',
        },
        {
          heading: 'المعادلات: SUM و AVERAGE و COUNTIF',
          body: 'استخدم =SUM(B2:B30) لجمع الحضور أو =COUNTIF(C2:C50, "Eligible") لعدّ المؤهلين.',
          practicalTip: 'راجع النطاق كي لا يُجمع صف العناوين.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'لماذا نكتب "19" بدلاً من "19 سنة" في عمود العمر؟',
          options: [
            'المعادلات مثل AVERAGE تعمل على الأرقام الخالصة فقط',
            'الحروف تعطل لوحة المفاتيح',
            'الأرقام توفر البطارية',
          ],
          correctIndex: 0,
          explanation: 'الأرقام الخالصة تتيح الحساب والفرز والتصفية بدقة.',
        },
        {
          id: 'q2',
          question: 'أي معادلة تعدّ الصفوف المطابقة لـ "Eligible" في C2:C20؟',
          options: ['=SUM(C2:C20)', '=COUNTIF(C2:C20, "Eligible")', '=MULTIPLY(C2:C20)'],
          correctIndex: 1,
          explanation: 'تحسب COUNTIF الخلايا المطابقة للشرط المحدد.',
        },
      ],
    },
    'mod-mobile-ledger': {
      title: 'المال عبر الهاتف ودفتر المشاريع',
      outcome: 'تتبع التدفق المالي اليومي، وتجنب القروض الخطرة، وحماية المحفظة الرقمية.',
      lessons: [
        {
          heading: 'فصل المال الشخصي عن رأس المال',
          body: 'خلط مصاريف البيت برأس مال المتجر يُفشل المشاريع الصغيرة. سجّل الداخل والخارج يومياً لمعرفة الربح الحقيقي.',
          practicalTip: 'دوّن رمز معاملة M-Pesa مع كل عملية بيع أو توريد.',
        },
        {
          heading: 'أمان المحفظة بدون تساهل',
          body: 'لا تشارك رمز PIN أو رمز SMS مع أي متصل يدعي إرسال منحة. المدفوعات الحقيقية لا تطلب OTP.',
          practicalTip: 'فعّل قفل الشريحة (SIM PIN) من الإعدادات.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'متصل يطلب رمز SMS من 4 أرقام لإرسال منحتك. ماذا تفعل؟',
          options: [
            'أقرأ الرمز بسرعة',
            'أغلق المكالمة ولا أشارك OTP أو PIN أبداً',
            'أرسل صورة بطاقة اللاجئ',
          ],
          correctIndex: 1,
          explanation: 'مشاركة رموز SMS تمكّن المحتالين من سرقة محفظتك أو شريحتك.',
        },
        {
          id: 'q2',
          question: 'أسلم عادة لمشروع شبابي صغير؟',
          options: [
            'فصل رأس المال عن المصروف الشخصي والتسجيل يومياً',
            'إنفاق كل الدخل قبل حساب الربح',
            'مشاركة الرمز السري مع الأصدقاء',
          ],
          correctIndex: 0,
          explanation: 'فصل رأس المال يضمن إعادة التزود وقياس الربح بدقة.',
        },
      ],
    },
  },
};

export function getLocalizedSkillModules(lang: Language): SkillModule[] {
  if (lang === 'en') return DIGITAL_SKILL_MODULES;
  const overrides = MODULES_LOCALIZED[lang];
  return DIGITAL_SKILL_MODULES.map((m) => ({
    ...m,
    ...(overrides[m.id] || {}),
  }));
}

const SCAM_LOCALIZED: Record<'sw' | 'ar', Record<string, Partial<ScamScenario>>> = {
  sw: {
    'scam-1': {
      messageText:
        'HONGERA! Umechaguliwa kwa Ufadhili wa UNHCR-DAFI 2026. Lipa ada ya usajili KES 1,850 kupitia Paybill 522522 kabla ya saa 11 jioni leo au nafasi ipewe mwingine.',
      redFlags: [
        'Inadai malipo ya KES 1,850 kupitia M-Pesa',
        'Shinikizo la haraka la saa 11 jioni',
        'Imetumwa kutoka namba binafsi isiyothibitishwa',
      ],
      lesson: 'Ufadhili halali katika Kakuma kamwe hautoi ada ya Paybill au usajili.',
    },
    'scam-2': {
      messageText:
        'Omba haraka! Kompyuta mpakato za bure + mafunzo ya uhamiaji Kanada kwa wahitimu. Jaza http://bit.ly/kakuma-free-grant-2026 na upakie picha ya Kitambulisho cha Mkimbizi.',
      redFlags: [
        'Kiungo kifupi cha bit.ly kinachoficha anwani halisi',
        'Ahadi zisizo halisi za "kompyuta za bure + uhamiaji"',
        'Inakusanya picha za Vitambulisho kwa wizi wa utambulisho',
      ],
      lesson: 'Matapeli hutumia viungo bandia vya uhamiaji kuiba picha za vitambulisho.',
    },
    'scam-3': {
      messageText:
        'Kakuma Bridge: Unastahili Mafunzo ya Sola (#KB-402). Nafasi 12 zimebaki. Fungua lango la Kakuma Bridge kuomba. Hakuna ada.',
      lesson: 'Arifa halali huelekeza lango rasmi kwa kumbukumbu, bila ada wala kuomba picha za vitambulisho.',
    },
    'scam-4': {
      messageText:
        'Mpendwa Afisa, mimi ni kutoka Bodi ya Elimu ya Kambi. Tafadhali tuma faili yako ya Excel yenye namba za wanafunzi na vitambulisho kwenye Gmail hii tuvihakiki.',
      redFlags: [
        'Hutumia @gmail.com ya bure kwa kazi rasmi',
        'Inaomba namba binafsi za wanafunzi na vitambulisho',
      ],
      lesson: 'Kamwe usitume namba au vitambulisho vya wanafunzi kwa barua pepe zisizothibitishwa.',
    },
    'scam-5': {
      messageText:
        'Habari mratibu, weka namba yako binafsi ya WhatsApp na namba ya lango la NGO kwenye ubao wa matangazo ili wanafunzi wakupigie moja kwa moja.',
      redFlags: [
        'Inaanika namba za wahudumu kwa usumbufu na uigaji',
        'Huwapa matapeli nafasi ya kuiga wasifu wa waratibu',
      ],
      lesson: 'Ulinganishaji wa siri huficha namba za wahudumu huku nafasi zikijazwa kwa usahihi.',
    },
    'scam-6': {
      messageText:
        'Ulinganisho: Njia ya Afya ya Jamii na Rekodi (#KB-415). Daraja lako C- linakidhi. Ingia kwenye akaunti yako kukagua mahitaji na kutuma.',
      lesson: 'Hakuna shinikizo la malipo wala viungo hatari—inakuelekeza kwenye lango rasmi.',
    },
  },
  ar: {
    'scam-1': {
      messageText:
        'مبروك! تم اختيارك لمنحة UNHCR-DAFI 2026. ادفع 1,850 شلن رسوم تسجيل عبر Paybill 522522 قبل 5 مساءً اليوم وإلا يذهب المقعد لغيرك.',
      redFlags: [
        'تطلب دفع 1,850 شلن عبر M-Pesa',
        'ضغط وقت مستعجل قبل 5 مساءً',
        'مرسلة من رقم هاتف شخصي غير موثق',
      ],
      lesson: 'المنح الحقيقية في كاكوما لا تفرض رسوم Paybill أو تسجيل أبداً.',
    },
    'scam-2': {
      messageText:
        'قدّم بسرعة! حواسيب مجانية + تدريب هجرة لكندا للخريجين. عبئ النموذج على http://bit.ly/kakuma-free-grant-2026 وارفع صورة بطاقة اللاجئ.',
      redFlags: [
        'رابط bit.ly مختصر يخفي الوجهة',
        'طُعم غير واقعي "حواسيب مجانية + إعادة توطين"',
        'يجمع صور بطاقات اللاجئين لسرقة الهوية',
      ],
      lesson: 'يستخدم المحتالون روابط التوطين المزيفة لسرقة نسخ بطاقات اللاجئين.',
    },
    'scam-3': {
      messageText:
        'جسر كاكوما: أنت مؤهل لتأهيل الطاقة الشمسية (#KB-402). تبقى 12 مقعداً. افتح بوابة جسر كاكوما للتقديم. بدون رسوم.',
      lesson: 'التنبيهات الحقيقية توجهك للبوابة الرسمية برمز، وبلا رسوم أو طلب صور وثائق.',
    },
    'scam-4': {
      messageText:
        'عزيزي المنسق، أنا من مجلس التعليم بالمخيم. صدّر ملف Excel الكامل بأرقام الطلاب وبطاقات اللاجئين وأرسله إلى Gmail هذا للتحقق.',
      redFlags: [
        'يستخدم بريد @gmail.com مجاني لعمل رسمي',
        'يطلب أرقام هواتف الطلاب وبطاقاتهم الخام',
      ],
      lesson: 'لا تصدّر أبداً أرقام الطلاب أو وثائقهم لبريد غير موثق.',
    },
    'scam-5': {
      messageText:
        'مرحباً منسق البرنامج، انشر رقم واتساب الشخصي ورقم بوابة المنظمة على لوحة الإعلانات ليراسلك الطلاب مباشرة.',
      redFlags: [
        'يعرّض أرقام الموظفين للإزعاج والانتحال',
        'يمكّن المحتالين من نسخ حسابات المنسقين لخداع الطلاب',
      ],
      lesson: 'المطابقة السرية تخفي أرقام الموظفين مع تعبئة المقاعد بدقة.',
    },
    'scam-6': {
      messageText:
        'تطابق أهلية: مسار صحة المجتمع والسجلات (#KB-415). درجتك C- تستوفي الشروط. سجل الدخول لحسابك للمراجعة والتقديم.',
      lesson: 'بلا ضغط مالي أو روابط مشبوهة—تدعوك للدخول عبر البوابة الرسمية.',
    },
  },
};

export function getLocalizedScamScenarios(lang: Language): ScamScenario[] {
  if (lang === 'en') return SCAM_SCENARIOS;
  const overrides = SCAM_LOCALIZED[lang];
  return SCAM_SCENARIOS.map((s) => ({
    ...s,
    ...(overrides[s.id] || {}),
  }));
}
