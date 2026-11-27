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
      title: 'Mpango wa Ufadhili wa DAFI (Shahada na Diploma)',
      provider: 'UNHCR na Windle International Kenya (WIK)',
      accreditation: 'UNHCR / Vyuo Vikuu Vinavyotambulika Kenya',
      gradeNote:
        'Shahada: C+ (Wanawake) / B- (Wanaume). Diploma: C (Wanawake) / C+ (Wanaume). Kozi maalum za TVET hukubali C-.',
      ageRule: 'Miaka 28 au chini',
      campAccess: 'Kakuma na Dadaab (Masomo katika Vyuo vya Kenya)',
      coverage: 'Ada kamili ya chuo kikuu/diploma, posho ya maisha, vitabu na usaidizi wa masomo',
      requiredDocuments: [
        'Kitambulisho cha Mkimbizi (GoK), Alien Card, au karatasi halali ya usajili ya UNHCR',
        'Cheti halisi cha KCSE / Result Slip na Leaving Certificate ya shule',
        'Barua ya udahili au uthibitisho wa maombi katika chuo kinachotambulika Kenya (ikiwa ipo)',
      ],
      officialVerifyGuide:
        'Thibitisha matangazo moja kwa moja katika ofisi za Windle International Kenya (WIK) Kakuma au tovuti rasmi ya UNHCR DAFI. Hakuna ada ya maombi.',
    },
    'opp-wusc-srp': {
      title: 'Mpango wa Wanafunzi Wakimbizi wa WUSC (SRP)',
      provider: 'World University Service of Canada (WUSC)',
      accreditation: 'Vyuo Vikuu na Vyuo vya Kanada (Makazi + Shahada)',
      gradeNote:
        'Daraja la chini la KCSE B- (Wanawake) na B+ (Wanaume), pamoja na uwezo mzuri wa Kiingereza au Kifaransa.',
      ageRule: 'Miaka 18–25 (asiye na ndoa wala wategemezi)',
      campAccess: 'Kambi za Kakuma na Dadaab',
      coverage:
        'Ufadhili kamili wa mwaka wa kwanza chuo kikuu, udhamini wa kwenda Kanada na usaidizi wa wanafunzi',
      requiredDocuments: [
        'Uthibitisho halisi wa Usajili wa UNHCR na Kitambulisho cha Mkimbizi cha Serikali ya Kenya',
        'Cheti halisi cha KCSE / Result Slip na Leaving Certificate',
        'Ukaazi wa ukimbizi nchini Kenya kwa angalau miaka 3 mfululizo',
      ],
      officialVerifyGuide:
        'Fuatilia matangazo rasmi ya kila mwaka kupitia mbao za matangazo za WUSC Kenya / UNHCR Kakuma. Usimlipie yeyote fedha kwa ahadi ya SRP.',
    },
    'opp-mastercard-kenya': {
      title: 'Mpango wa Wasomi wa Mastercard Foundation (Vyuo vya Kenya)',
      provider: 'USIU-Africa na Chuo Kikuu cha Nairobi',
      accreditation: 'Vyuo Vikuu Vilivyoidhinishwa na CUE Kenya',
      gradeNote:
        'Kiwango cha chini KCSE C+ kwa shahada (B- au zaidi kwa STEM/Afya). Wakimbizi wanakubaliwa hadi miaka 32.',
      ageRule: 'Hadi miaka 32 kwa vijana wakimbizi na waliokimbia makazi',
      campAccess: 'Wazi kwa wakimbizi wa Kakuma na vijana wa Kenya',
      coverage: 'Ada kamili, malazi, posho ya kila mwezi, kompyuta mpakato, bima ya afya na ushauri',
      requiredDocuments: [
        'Kitambulisho cha Mkimbizi au Cheti rasmi cha Utambulisho (Attestation)',
        'Cheti cha KCSE / Result Slip (au ulinganisho wa KNQA)',
        'Uthibitisho wa uhitaji wa kifedha na uongozi katika jamii',
      ],
      officialVerifyGuide:
        'Omba kupitia tovuti rasmi za vyuo washirika (USIU-Africa au Chuo Kikuu cha Nairobi). Usitume pesa kwa madalali.',
    },
    'opp-kepler-snhu': {
      title: 'Njia ya Shahada ya Kepler Kakuma na SNHU GEM',
      provider: 'Kepler & Southern New Hampshire University (SNHU)',
      accreditation: 'Shahada za Marekani Zilizoidhinishwa na NECHE',
      gradeNote:
        'Inahitaji kuhitimu sekondari (kawaida KCSE C- au sawa) na kufaulu mtihani wa Kiingereza, hisabati na fikra makini wa Kepler.',
      ageRule: 'Miaka 18+',
      campAccess: 'Inafundishwa moja kwa moja Kakuma na Kalobeyei',
      coverage:
        'Shahada zinazotambulika za Usimamizi, Usimamizi wa Afya na Mawasiliano bila kuondoka kambini',
      requiredDocuments: [
        'Manifest ya UNHCR / Kitambulisho cha Mkimbizi au Kitambulisho cha Taifa',
        'Cheti cha kuhitimu shule ya upili / KCSE slip',
        'Kufaulu tathmini ya utayari ya kujiunga na Kepler',
      ],
      officialVerifyGuide:
        'Omba wakati wa udahili rasmi kupitia timu ya Kepler Kakuma au kepler.org. Kamilisha Moduli za Kidijitali 01–03 kujiandaa.',
    },
    'opp-donbosco-technical': {
      title: 'Don Bosco Kakuma — Ufundi wa ICT, Umeme na Uhazili',
      provider: 'Taasisi ya Ufundi ya Don Bosco Kakuma',
      accreditation: 'Vyeti vya Kitaifa vya KNEC na NITA',
      gradeNote:
        'Inahitaji kukamilisha Kidato cha Nne (daraja lolote D- na kuendelea) pamoja na uelewa wa msingi wa Kiingereza.',
      ageRule: 'Miaka 16–30',
      campAccess: 'Kambi ya Kakuma na Jamii Wenyeji Turkana',
      coverage: 'Mafunzo ya kitaaluma yaliyothibitishwa katika Umeme, ICT na Usimamizi wa Ofisi',
      requiredDocuments: [
        'Kadi ya KASI / Manifest ya Mkimbizi au Kitambulisho cha Taifa',
        'Matokeo ya KCSE au Leaving Certificate ya Shule ya Upili',
      ],
      officialVerifyGuide:
        'Jiandikishe ana kwa ana katika kituo cha Don Bosco Kakuma au kupitia donboscokakuma.org wakati wa udahili wa muhula.',
    },
    'opp-donbosco-artisan': {
      title: 'Don Bosco Kakuma — Ufundi wa Sola, Uchomeleaji, Bomba na Uashi',
      provider: 'Taasisi ya Ufundi ya Don Bosco Kakuma',
      accreditation: 'Mtihani wa Biashara wa Serikali NITA (Daraja III–I)',
      gradeNote:
        'Wazi kwa wahitimu wote wa Kidato cha Nne ikiwemo D, D-, na E. Hulenga uwezo wa vitendo na kusoma/kuandika.',
      ageRule: 'Miaka 16+',
      campAccess: 'Kakuma 1–4 na Kalobeyei',
      coverage:
        'Mafunzo ya vitendo ya Umeme wa Jua (Solar PV), Uchomeleaji, Mabomba, Useremala, Uashi na Ushonaji',
      requiredDocuments: [
        'Manifest ya Mkimbizi / Kadi ya KASI au Kitambulisho cha Taifa',
        'Ukaguzi wa msingi wa kusoma na kuandika (hakuna kikwazo cha daraja la juu la KCSE)',
      ],
      officialVerifyGuide:
        'Tembelea ofisi ya udahili ya Don Bosco Kakuma moja kwa moja. Imeundwa mahsusi ili alama za chini zisizuie vijana kujiajiri.',
    },
    'opp-learning-lions': {
      title: 'Learning Lions — Kambi ya ICT (Mobile LEAP & Kazi za Mtandaoni)',
      provider: 'Learning Lions (Kakuma / Turkana)',
      accreditation: 'Ujuzi wa Sekta ya Kidijitali na Kazi Huru',
      gradeNote:
        'Hakuna kikwazo kikali cha alama za KCSE—mchujo huzingatia ari, utatuzi wa matatizo na kujitolea katika teknolojia.',
      ageRule: 'Miaka 18–30',
      campAccess: 'Kakuma, Kalobeyei na Kaunti ya Turkana',
      coverage:
        'Mafunzo ya bure ya ICT yanayofundisha usanifu picha, utengenezaji wa tovuti, uhuishaji na kazi huru za mtandaoni',
      requiredDocuments: [
        'Kitambulisho cha Mkimbizi / Manifest au Kitambulisho cha Taifa',
        'Kukamilisha tathmini ya utatuzi wa matatizo ya Mobile LEAP',
      ],
      officialVerifyGuide:
        'Omba kupitia learninglions.org nafasi zinapofunguliwa. Kamilisha Moduli za Kidijitali 01 na 03 kuimarisha utayari wako.',
    },
    'opp-jrs-bridging': {
      title: 'JRS Kakuma — Mafunzo ya Maisha, Lugha na Daraja la Kidijitali',
      provider: 'Jesuit Refugee Service (JRS) Kenya',
      accreditation: 'Cheti cha Jamii na Daraja la JRS',
      gradeNote:
        'Kozi jumuishi kwa matokeo yote ya Kidato cha Nne, hususan kwa wahitimu wasio na hati za kusafiria au wanaohitaji maandalizi ya TEHAMA/Lugha.',
      ageRule: 'Miaka 17+',
      campAccess: 'Vituo vya Mafunzo vya Kakuma 1–4 na Kalobeyei',
      coverage: 'Kozi fupi za bure za ujuzi wa kompyuta, Kiingereza, ushonaji na stadi za maisha',
      requiredDocuments: [
        'Uthibitisho wa Usajili wa UNHCR / Kitambulisho cha Mkimbizi au Manifest',
        'Cheti cha Shule / KCSE Slip (ikiwa kipo)',
      ],
      officialVerifyGuide:
        'Wasiliana na waratibu wa elimu wa JRS katika vituo vya Kakuma au Kalobeyei. Mafunzo yote ya JRS ni bure kabisa.',
    },
  },
  ar: {
    'opp-dafi-kenya': {
      title: 'برنامج منح DAFI الجامعية (البكالوريوس والدبلوم)',
      provider: 'المفوضية السامية لشؤون اللاجئين (UNHCR) وويندل الدولية كينيا',
      accreditation: 'المفوضية / الجامعات الكينية الحكومية والمعتمدة',
      gradeNote:
        'البكالوريوس: C+ (إناث) / B- (ذكور). الدبلوم: C (إناث) / C+ (ذكور). بعض مسارات التدريب المهني تقبل C-.',
      ageRule: '28 سنة أو أقل',
      campAccess: 'كاكوما وداداب (الدراسة في الجامعات الكينية)',
      coverage: 'الرسوم الدراسية الكاملة، مخصص المعيشة، الكتب والدعم الأكاديمي',
      requiredDocuments: [
        'بطاقة اللاجئ الحكومية (GoK) أو بطاقة الأجنبي أو وثيقة تسجيل سارية من المفوضية',
        'شهادة KCSE الأصلية أو كشف الدرجات وشهادة المغادرة المدرسية',
        'خطاب قبول أو إثبات تقديم في مؤسسة تعليمية معترف بها في كينيا (إن توفر)',
      ],
      officialVerifyGuide:
        'تحقق من الإعلانات مباشرة عبر مكاتب Windle International Kenya في كاكوما أو بوابة منح DAFI الرسمية. لا توجد أي رسوم تقديم.',
    },
    'opp-wusc-srp': {
      title: 'برنامج WUSC للطلاب اللاجئين (SRP)',
      provider: 'الخدمة الجامعية العالمية الكندية (WUSC)',
      accreditation: 'جامعات وكليات كندية (إعادة توطين + شهادة جامعية)',
      gradeNote:
        'الحد الأدنى في KCSE هو B- (إناث) و B+ (ذكور) مع إتقان اللغة الإنجليزية أو الفرنسية.',
      ageRule: '18–25 سنة (أعزب وبدون معالين)',
      campAccess: 'مخيمات كاكوما وداداب',
      coverage:
        'تمويل كامل للسنة الجامعية الأولى وكفالة إعادة التوطين إلى كندا ودعم الأقران في الحرم الجامعي',
      requiredDocuments: [
        'إثبات تسجيل أصلي من المفوضية وبطاقة لاجئ من حكومة كينيا',
        'شهادة KCSE الأصلية وكشف الدرجات وشهادة المغادرة الثانوية',
        'إقامة لاجئ متواصلة في كينيا لمدة لا تقل عن 3 سنوات',
      ],
      officialVerifyGuide:
        'تابع الإعلانات السنوية الرسمية عبر لوحات WUSC كينيا ومكاتب التعليم في كاكوما. لا تدفع مالاً لأي وسيط.',
    },
    'opp-mastercard-kenya': {
      title: 'برنامج مؤسسة ماستركارد للمنح الدراسية (جامعات كينيا الشريكة)',
      provider: 'جامعة USIU-Africa وجامعة نيروبي',
      accreditation: 'جامعات معتمدة من هيئة التعليم الجامعي الكينية (CUE)',
      gradeNote:
        'الحد الأدنى KCSE C+ للبكالوريوس (أو B- للتخصصات العلمية والصحية). يُقبل اللاجئون حتى عمر 32 سنة.',
      ageRule: 'حتى 32 سنة للشباب اللاجئين والنازحين',
      campAccess: 'مفتوح للاجئي كاكوما والشباب الكيني',
      coverage: 'الرسوم الدراسية الكاملة، السكن، راتب شهري، حاسوب محمول، تأمين صحي وإرشاد مهني',
      requiredDocuments: [
        'بطاقة هوية اللاجئ أو شهادة إثبات رسمية',
        'شهادة KCSE / كشف الدرجات (أو معادلة KNQA للشهادات الأخرى)',
        'إثبات الحاجة المالية وسجل القيادة والمبادرة المجتمعية',
      ],
      officialVerifyGuide:
        'قدّم فقط عبر البوابات الرسمية للجامعات الشريكة (USIU-Africa أو جامعة نيروبي). لا ترسل أموالاً للسماسرة.',
    },
    'opp-kepler-snhu': {
      title: 'مسار كيبلر كاكوما وشهادة SNHU GEM الجامعية',
      provider: 'كيبلر وجامعة جنوب نيو هامبشاير (SNHU)',
      accreditation: 'شهادات أمريكية معتمدة من NECHE',
      gradeNote:
        'يتطلب إتمام الثانوية (عادة KCSE C- أو ما يعادلها) واجتياز اختبار القبول في الإنجليزية والرياضيات والتفكير النقدي.',
      ageRule: '18 سنة فأكثر',
      campAccess: 'يُدرّس مباشرة داخل كاكوما وكالوبيي',
      coverage: 'شهادات بكالوريوس ودبلوم معتمدة في الإدارة وإدارة الرعاية الصحية دون مغادرة المخيم',
      requiredDocuments: [
        'كشف المفوضية (Manifest) / بطاقة اللاجئ أو الهوية الوطنية',
        'شهادة إتمام المرحلة الثانوية / كشف KCSE',
        'اجتياز تقييم الجاهزية للالتحاق بكيبلر',
      ],
      officialVerifyGuide:
        'قدّم خلال فترات القبول الرسمية عبر فريق كيبلر في كاكوما أو موقع kepler.org. أكمل الوحدات الرقمية 01–03 للاستعداد.',
    },
    'opp-donbosco-technical': {
      title: 'دون بوسكو كاكوما — المسار التقني (تقنية المعلومات والكهرباء والسكرتارية)',
      provider: 'معهد دون بوسكو التقني كاكوما',
      accreditation: 'شهادات وطنية معتمدة من KNEC و NITA',
      gradeNote:
        'يتطلب إتمام الصف الرابع الثانوي (أي درجة D- فأعلى) مع إلمام أساسي باللغة الإنجليزية.',
      ageRule: '16–30 سنة',
      campAccess: 'مخيم كاكوما والمجتمع المضيف في توركانا',
      coverage: 'تدريب تقني معتمد في التركيبات الكهربائية وتقنية المعلومات وإدارة المكاتب',
      requiredDocuments: [
        'بطاقة KASI / كشف المفوضية أو الهوية الوطنية الكينية',
        'كشف درجات KCSE أو شهادة المغادرة الثانوية',
      ],
      officialVerifyGuide:
        'سجّل حضورياً في معهد دون بوسكو كاكوما أو عبر donboscokakuma.org خلال فترات التسجيل الفصلية.',
    },
    'opp-donbosco-artisan': {
      title: 'دون بوسكو كاكوما — الحرف المهنية (الطاقة الشمسية، اللحام، السباكة والبناء)',
      provider: 'معهد دون بوسكو التقني كاكوما',
      accreditation: 'اختبار المهن الحكومي NITA (الدرجات III–I)',
      gradeNote:
        'مفتوح لجميع خريجي الثانوية بمن فيهم درجات D و D- و E. يركز على المهارة العملية والقراءة والكتابة.',
      ageRule: '16 سنة فأكثر',
      campAccess: 'كاكوما 1–4 وكالوبيي',
      coverage:
        'ورش عملية في الطاقة الشمسية واللحام والسباكة والنجارة والبناء والخياطة',
      requiredDocuments: [
        'كشف المفوضية / بطاقة KASI أو الهوية الوطنية',
        'تقييم أساسي للقراءة والكتابة (لا يشترط معدل KCSE مرتفع)',
      ],
      officialVerifyGuide:
        'توجّه مباشرة لمكتب القبول في دون بوسكو كاكوما. صُمم خصيصاً لضمان عدم بقاء أي شاب بلا مهارة مهنية.',
    },
    'opp-learning-lions': {
      title: 'ليرنينغ لاينز — معسكر تقنية المعلومات والعمل الرقمي الحر',
      provider: 'Learning Lions (كاكوما / توركانا)',
      accreditation: 'تدريب مهني رقمي وجاهزية العمل الحر',
      gradeNote:
        'لا يشترط معدل KCSE محدد—يركز الاختيار على الشغف وحل المشكلات والالتزام بالتعلم التقني.',
      ageRule: '18–30 سنة',
      campAccess: 'كاكوما وكالوبيي ومقاطعة توركانا',
      coverage:
        'تدريب مجاني في التصميم الجرافيكي وتطوير الويب والرسوم المتحركة والعمل الحر عبر الإنترنت',
      requiredDocuments: [
        'بطاقة اللاجئ / كشف المفوضية أو الهوية الوطنية',
        'إتمام تقييم حل المشكلات والدافع لبرنامج Mobile LEAP',
      ],
      officialVerifyGuide:
        'قدّم عبر learninglions.org عند فتح الدفعات. أكمل الوحدات الرقمية 01 و03 لتعزيز فرص قبولك.',
    },
    'opp-jrs-bridging': {
      title: 'خدمة اللاجئين اليسوعية (JRS) كاكوما — سبل العيش واللغات والتأهيل الرقمي',
      provider: 'خدمة اللاجئين اليسوعية (JRS) كينيا',
      accreditation: 'شهادة تأهيل مجتمعي وجسر جامعي من JRS',
      gradeNote:
        'دورات تأهيلية شاملة لجميع درجات الثانوية، تدعم خصوصاً من يفتقدون وثائق السفر أو يحتاجون لتقوية اللغة والحاسوب.',
      ageRule: '17 سنة فأكثر',
      campAccess: 'مراكز التعلم في كاكوما 1–4 وكالوبيي',
      coverage: 'دورات تأهيلية قصيرة مجانية في مهارات الحاسوب والإنجليزية والخياطة وسبل العيش',
      requiredDocuments: [
        'إثبات تسجيل المفوضية / بطاقة اللاجئ أو الكشف',
        'شهادة المدرسة أو كشف KCSE (إن توفر)',
      ],
      officialVerifyGuide:
        'تواصل مع مسؤولي التعليم في مراكز JRS بكاكوما أو كالوبيي. جميع تدريبات JRS مجانية 100%.',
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
      outcome:
        'Panga faili za masomo, andika barua pepe rasmi, na tumia nyaraka za mtandaoni hata kwa intaneti hafifu.',
      lessons: [
        {
          heading: 'Kupa Majina Sahihi Faili na Kuhifadhi PDF',
          body: 'Wahitimu wengi wa Kakuma hukosa nafasi kwa sababu matokeo yao ya KCSE au Kitambulisho cha Mkimbizi huhifadhiwa kama "IMG_20260412.jpg" ndani ya WhatsApp. Badilisha jina liwe wazi kama "Amina_Hassan_KCSE_Slip_2025.pdf" na weka nakala kwenye hifadhi salama.',
          practicalTip: 'Tumia programu za bure za kuchanganua nyaraka mchana ili picha isiwe na kivuli.',
        },
        {
          heading: 'Kuandika Barua Pepe Rasmi ya Maombi',
          body: 'Barua pepe nzuri ina sehemu tatu: Mada maalum ("Maombi ya Mafunzo ya Sola — Ref #KB-402"), salamu ya heshima, na sentensi fupi nne zinazoeleza daraja lako la KCSE na hati ulizoambatanisha.',
          practicalTip: 'Jitumie jaribio la barua pepe kwanza unapoweka faili za PDF kwenye mtandao wa polepole.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Ni jina lipi la faili linalofaa zaidi unapopakia cheti chako cha KCSE?',
          options: [
            'WhatsApp Image 2026-03-01 at 10.22.jpg',
            'Peter_Deng_KCSE_Result_Slip.pdf',
            'doc1_final_final.jpg',
          ],
          correctIndex: 1,
          explanation: 'Faili za PDF zenye jina kamili huzuia waajiri au wakaguzi kupoteza au kukataa hati yako.',
        },
        {
          id: 'q2',
          question: 'Unapaswa kuweka nini kila mara kwenye Mada (Subject Line) ya barua pepe ya maombi?',
          options: [
            'Habari tafadhali nisaidie',
            'Jina la Programu na Namba ya Kumbukumbu',
            'Namba yako ya siri ya M-Pesa',
          ],
          correctIndex: 1,
          explanation: 'Kuweka jina la programu na kumbukumbu husaidia waratibu kupanga maombi yako kwa usahihi.',
        },
      ],
    },
    'mod-document-readiness': {
      title: 'Mpango wa Taaluma na Utayari wa Hati',
      outcome:
        'Linganisha alama yako ya KCSE na kozi za daraja na uandae CV bora hata bila uzoefu wa kazi rasmi.',
      lessons: [
        {
          heading: 'Kila Daraja la KCSE Lina Hatua ya Kujenga Maisha',
          body: 'Kupata C-, D+, D, au D- hakumalizi ndoto yako. Vyeti vya ufundi, kozi za wiki 12, na mafunzo ya kidijitali vimeundwa kugeuza bidii yako kuwa kipato halali na kuepuka vishawishi vya mtaani.',
          practicalTip: 'Kama huna pasipoti au hati ya kusafiria leo, chagua kozi za ndani ya kambi au mtandaoni huku ukifuatilia hati.',
        },
        {
          heading: 'Kuandika CV ya Ukurasa Mmoja ya Mhitimu',
          body: 'Bila ajira ya awali, onyesha uongozi shuleni (kiongozi wa klabu, kiranja, michezo), kujitolea katika sehemu yako ya Kakuma, lugha unazozungumza, na moduli za kidijitali ulizokamilisha.',
          practicalTip: 'Weka mdhamini mmoja mwaminifu kama mwalimu mkuu au kiongozi wa vijana wa sehemu yako.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Ikiwa umepata D+ na huna Hati ya Kusafiria kwa sasa, hatua gani bora kuchukua mara moja?',
          options: [
            'Kukata tamaa na kupuuza matangazo ya mafunzo',
            'Kumlipa dalali mtandaoni KES 3,000 kwa ufadhili wa nje',
            'Kujiunga na kozi ya daraja ya ndani ya kambi inayokubali Kitambulisho cha Mkimbizi au cheti cha KCSE',
          ],
          correctIndex: 2,
          explanation: 'Kozi za ufundi na daraja za ndani hujenga ujuzi unaotambulika bila kuhitaji hati za kusafiria.',
        },
        {
          id: 'q2',
          question: 'Nini hufanya CV ya mhitimu wa Kidato cha Nne ivutie bila historia ya ajira?',
          options: [
            'Uongozi wa shule, huduma kwa jamii, na uwezo wa lugha nyingi',
            'Kuiga shahada ya chuo kikuu ya mtu mwingine',
            'Kuacha namba ya simu wazi',
          ],
          correctIndex: 0,
          explanation: 'Lugha nyingi, kujitolea, na moduli ulizokamilisha huonyesha uaminifu kwa wadau.',
        },
      ],
    },
    'mod-data-spreadsheets': {
      title: 'Misingi ya Majedwali (Spreadsheets) na Data',
      outcome: 'Tumia majedwali, kanuni za msingi, na uingizaji sahihi wa data unaohitajika kliniki na ofisini.',
      lessons: [
        {
          heading: 'Kwa Nini Usafi wa Data Ni Muhimu Kambini',
          body: 'Kliniki za jamii, timu za umeme wa jua, na maghala hutegemea majedwali sahihi kufuatilia vifaa na mahudhurio. Kuandika tarehe kwa mpangilio mmoja (YYYY-MM-DD) na kuweka thamani moja kwa kila kisanduku huzuia makosa.',
          practicalTip: 'Usichanganye maandishi ndani ya safu za namba—andika "25" pekee ili kanuni za SUM zifanye kazi.',
        },
        {
          heading: 'Kanuni Muhimu: SUM, AVERAGE, na COUNTIF',
          body: 'Kujua kujumlisha mahudhurio kwa =SUM(B2:B30) au kuhesabu wanaostahili kwa =COUNTIF(C2:C50, "Eligible") kunakupa sifa ya mafunzo ya ukarani wa data.',
          practicalTip: 'Kagua safu kabla ya kutuma jedwali ili mstari wa kichwa usijumlishwe.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Kwa nini safu inayorekodi umri wa washiriki inapaswa kuwa na namba kama "19" badala ya "miaka 19"?',
          options: [
            'Kwa sababu majedwali hufanya hesabu kama AVERAGE kwenye namba halisi pekee',
            'Kwa sababu herufi huharibu kibodi',
            'Kwa sababu namba hutumia betri nyingi',
          ],
          correctIndex: 0,
          explanation: 'Kutenganisha namba na maandishi huwezesha kanuni, uchujaji na upangaji kufanya kazi.',
        },
        {
          id: 'q2',
          question: 'Ni kanuni ipi huhesabu safu ngapi katika C2:C20 zina neno "Eligible"?',
          options: ['=SUM(C2:C20)', '=COUNTIF(C2:C20, "Eligible")', '=MULTIPLY(C2:C20)'],
          correctIndex: 1,
          explanation: 'COUNTIF hukagua eneo la data kulingana na sharti maalum na kutoa idadi.',
        },
      ],
    },
    'mod-mobile-ledger': {
      title: 'Fedha za Simu na Daftari la Biashara Ndogo',
      outcome: 'Fuatilia mapato ya kila siku, epuka mikopo ya riba kandamizi, na linda pochi ya simu.',
      lessons: [
        {
          heading: 'Kutenganisha Fedha za Binafsi na Mtaji wa Biashara',
          body: 'Biashara nyingi za vijana hukwama mwezi wa kwanza kwa kuchanganya matumizi ya nyumbani na mtaji wa duka. Kuandika kila fedha inayoingia na kutoka kila siku hukusaidia kuona faida halisi.',
          practicalTip: 'Andika msimbo wa muamala wa M-Pesa pamoja na sababu ya malipo kila siku.',
        },
        {
          heading: 'Usalama Kamili wa Pochi ya Simu',
          body: 'Usiwahi kumpa mtu yeyote PIN yako ya M-Pesa au msimbo wa SMS wa kuthibitisha hata akidai kuwa afisa wa ufadhili au huduma kwa wateja.',
          practicalTip: 'Weka kufuli la SIM PIN kwenye mipangilio ya simu yako ili kulinda laini ikipotea.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'Mpigaji simu anasema anakutumia posho ya masomo na anakuomba usome msimbo wa tarakimu 4 uliopokea kwa SMS. Ufanye nini?',
          options: [
            'Soma msimbo haraka ili usikose posho',
            'Kata simu mara moja na usishiriki kamwe msimbo wa OTP au PIN',
            'Tuma picha ya Kitambulisho cha Mkimbizi kwanza',
          ],
          correctIndex: 1,
          explanation: 'Msimbo huo wa SMS ni jaribio la wizi wa akaunti ya simu. Usishiriki OTP kamwe.',
        },
        {
          id: 'q2',
          question: 'Ni tabia ipi salama zaidi unapoendesha biashara ndogo ya vijana?',
          options: [
            'Tenganisha mtaji wa biashara na matumizi binafsi na urekodi hesabu kila siku',
            'Tumia mapato yote ya siku kabla ya kuhesabu faida',
            'Shiriki PIN yako ya pochi na marafiki wote',
          ],
          correctIndex: 0,
          explanation: 'Kutenganisha mtaji huhakikisha unaweza kununua mzigo mpya na kupima faida halisi.',
        },
      ],
    },
  },
  ar: {
    'mod-workspace-basics': {
      title: 'مهارات الحاسوب والهاتف الذكي للعمل',
      outcome: 'تنظيم ملفات الدراسة، وكتابة رسائل بريد رسمية، وإدارة الوثائق عبر الإنترنت باتصال محدود.',
      lessons: [
        {
          heading: 'تسمية الملفات بوضوح وحفظها بصيغة PDF',
          body: 'يفقد كثير من خريجي كاكوما فرصاً لأن كشف درجات KCSE أو بطاقة اللاجئ محفوظة باسم "IMG_20260412.jpg" وسط مجلدات واتساب. أعد تسمية الملفات بوضوح مثل "Amina_Hassan_KCSE_Slip_2025.pdf" واحتفظ بنسخة احتياطية.',
          practicalTip: 'استخدم تطبيقات المسح الضوئي المجانية في ضوء النهار لقص حواف الوثيقة بوضوح دون ظلال.',
        },
        {
          heading: 'كتابة بريد إلكتروني رسمي للتقديم',
          body: 'يتكون البريد القوي من ثلاثة أجزاء: عنوان موضوع محدد ("طلب التحاق بدورة الطاقة الشمسية — مرجع #KB-402")، وتحية مهذبة، وأربع جمل موجزة توضح درجتك في KCSE والملفات المرفقة.',
          practicalTip: 'أرسل نسخة تجريبية لنفسك أولاً عند إرفاق ملفات PDF عبر اتصال بطيء.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'ما هو أفضل اسم للملف عند رفع شهادة KCSE إلى بوابة التقديم؟',
          options: [
            'WhatsApp Image 2026-03-01 at 10.22.jpg',
            'Peter_Deng_KCSE_Result_Slip.pdf',
            'doc1_final_final.jpg',
          ],
          correctIndex: 1,
          explanation: 'ملفات PDF الواضحة بالاسم الكامل تمنع ضياع أو رفض وثائقك.',
        },
        {
          id: 'q2',
          question: 'ما الذي يجب أن تتضمنه دائماً في خانة الموضوع (Subject) لبريد التقديم؟',
          options: [
            'مرحباً أرجو مساعدتي',
            'عنوان البرنامج والرمز المرجعي',
            'الرقم السري لهاتفك وخدمة M-Pesa',
          ],
          correctIndex: 1,
          explanation: 'كتابة عنوان البرنامج والرمز المرجعي يساعد المنسقين على فرز طلبك بدقة.',
        },
      ],
    },
    'mod-document-readiness': {
      title: 'تخطيط المسار المهني وجاهزية الوثائق',
      outcome: 'ربط نتيجتك في KCSE بمسارات تأهيلية واقعية وإعداد سيرة ذاتية قوية دون خبرة عمل سابقة.',
      lessons: [
        {
          heading: 'كل درجة في KCSE لها خطوة بنّاءة تالية',
          body: 'الحصول على C- أو D+ أو D أو D- لا ينهي حلمك المهني. الشهادات المهنية وبرامج التأهيل لمدة 12 أسبوعاً والتلمذة الرقمية صُممت لتحويل الجهد العملي إلى دخل حقيقي.',
          practicalTip: 'إذا لم يكن لديك جواز سفر أو وثيقة سفر اليوم، ركّز على البرامج داخل المخيم أو عن بُعد ريثما تكتمل أوراقك.',
        },
        {
          heading: 'بناء سيرة ذاتية من صفحة واحدة للخريج',
          body: 'دون خبرة عمل مدفوعة، أبرز قيادتك المدرسية والتطوع في قطاعك بكاكوما واللغات التي تتقنها والوحدات الرقمية التي أتممتها.',
          practicalTip: 'اذكر معرّفاً صادقاً واحداً مثل مدير مدرستك الثانوية أو قائد الشباب في قطاعك.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'إذا حصلت على D+ ولا تملك وثيقة سفر حالياً، ما هي الخطوة الأذكى فوراً؟',
          options: [
            'الاستسلام وتجاهل إعلانات التأهيل',
            'دفع 3,000 شلن لسمسار إلكتروني للحصول على منحة دولية',
            'الالتحاق بدورة تأهيلية محلية تقبل بطاقة اللاجئ أو كشف KCSE',
          ],
          correctIndex: 2,
          explanation: 'برامج التأهيل والتدريب المهني المحلية تبني مهارات معتمدة دون الحاجة لوثائق سفر دولية.',
        },
        {
          id: 'q2',
          question: 'ما الذي يجعل السيرة الذاتية لخريج الثانوية مميزة دون وظائف سابقة؟',
          options: [
            'القيادة المدرسية وخدمة المجتمع وإتقان عدة لغات',
            'نسخ شهادة جامعية لشخص آخر',
            'ترك رقم الهاتف فارغاً',
          ],
          correctIndex: 0,
          explanation: 'إتقان اللغات والتطوع وإتمام الوحدات الرقمية يثبت جديتك للشركاء.',
        },
      ],
    },
    'mod-data-spreadsheets': {
      title: 'أساسيات الجداول الحسابية وإدخال البيانات',
      outcome: 'استخدام الجداول المنظمة والمعادلات الأساسية وإدخال البيانات بدقة للعيادات والمشاريع.',
      lessons: [
        {
          heading: 'أهمية دقة البيانات في عمليات المخيم',
          body: 'تعتمد العيادات المجتمعية وفرق الطاقة الشمسية والمستودعات على الجداول الدقيقة لمتابعة المخزون والحضور. إدخال التواريخ بنمط موحد (YYYY-MM-DD) يمنع الأخطاء المكلفة.',
          practicalTip: 'لا تخلط النصوص داخل أعمدة الأرقام—اكتب "25" فقط لتعمل معادلات SUM بشكل سليم.',
        },
        {
          heading: 'المعادلات الأساسية: SUM و AVERAGE و COUNTIF',
          body: 'إتقان جمع الحضور عبر =SUM(B2:B30) أو عدّ المؤهلين عبر =COUNTIF(C2:C50, "Eligible") يؤهلك فوراً لتدريب مساعد إدخال بيانات.',
          practicalTip: 'راجع نطاق الخلايا قبل المشاركة حتى لا يُجمع صف العناوين بالخطأ.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'لماذا يجب أن يحتوي عمود أعمار المشاركين على أرقام مثل "19" بدلاً من "19 سنة"؟',
          options: [
            'لأن الجداول لا تشغّل معادلات مثل AVERAGE إلا على القيم الرقمية الخالصة',
            'لأن كتابة الحروف تعطل لوحة المفاتيح',
            'لأن الأرقام تستهلك بطارية أكبر',
          ],
          correctIndex: 0,
          explanation: 'فصل الأرقام عن النصوص يسمح بعمل المعادلات والفرز والتصفية بشكل صحيح.',
        },
        {
          id: 'q2',
          question: 'أي معادلة تعدّ الصفوف التي تحتوي على كلمة "Eligible" في النطاق C2:C20؟',
          options: ['=SUM(C2:C20)', '=COUNTIF(C2:C20, "Eligible")', '=MULTIPLY(C2:C20)'],
          correctIndex: 1,
          explanation: 'تتحقق دالة COUNTIF من نطاق محدد وفق شرط وتُرجع عدد المطابقات.',
        },
      ],
    },
    'mod-mobile-ledger': {
      title: 'المعاملات المالية عبر الهاتف ودفتر المشاريع الصغيرة',
      outcome: 'تتبع الدخل اليومي، وتجنب فخاخ القروض، وحماية حسابات المحافظ الرقمية.',
      lessons: [
        {
          heading: 'فصل المصروف الشخصي عن رأس مال المشروع',
          body: 'تفشل مشاريع شبابية كثيرة في شهرها الأول بسبب خلط مصاريف المنزل برأس مال البضاعة. تسجيل كل مبلغ داخل وخارج يومياً يكشف الربح الحقيقي.',
          practicalTip: 'دوّن رمز معاملة M-Pesa مع غرضها لكل عملية بيع أو توريد.',
        },
        {
          heading: 'أمان المحفظة الرقمية بدون تساهل',
          body: 'لا تشارك أبداً رمز PIN الخاص بـ M-Pesa أو رمز التحقق SMS مع أي متصل يدعي أنه موظف منح أو خدمة عملاء.',
          practicalTip: 'فعّل قفل شريحة الاتصال (SIM PIN) لحماية رقمك إذا فُقد الهاتف.',
        },
      ],
      quiz: [
        {
          id: 'q1',
          question: 'يتصل شخص ويدعي أنه سيرسل منحتك ويطلب منك قراءة الرمز المكون من 4 أرقام الذي وصلك للتو عبر SMS. ماذا تفعل؟',
          options: [
            'أقرأ الرمز فوراً حتى لا تفوتني المنحة',
            'أغلق المكالمة فوراً ولا أشارك رموز OTP أو PIN أبداً',
            'أرسل صورة بطاقة اللاجئ أولاً',
          ],
          correctIndex: 1,
          explanation: 'هذا الرمز يهدف غالباً للاستيلاء على محفظتك أو شريحتك. لا تشارك OTP أبداً.',
        },
        {
          id: 'q2',
          question: 'ما هي أسلم عادة عند إدارة مشروع شبابي صغير؟',
          options: [
            'فصل رأس مال البضاعة عن المصروف الشخصي وتسجيل الحسابات يومياً',
            'إنفاق كل دخل اليوم قبل حساب الأرباح',
            'مشاركة رمز المحفظة مع الأصدقاء',
          ],
          correctIndex: 0,
          explanation: 'فصل رأس المال يضمن قدرتك على إعادة التزود بالبضاعة وقياس الربح الحقيقي.',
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
        'HONGERA! Umechaguliwa kwa Ufadhili wa Chuo Kikuu wa UNHCR-DAFI 2026. Lipa ada ya usajili KES 1,850 kupitia Paybill 522522 kabla ya saa 11 jioni leo au nafasi ipewe mwingine.',
      redFlags: [
        'Inadai malipo ya KES 1,850 ya M-Pesa',
        'Inatumia shinikizo la haraka la saa 11 jioni',
        'Imetumwa kutoka namba binafsi isiyothibitishwa',
      ],
      lesson:
        'Ufadhili halali katika Kakuma kamwe hautoi malipo ya usajili kupitia Paybill au namba za simu binafsi.',
    },
    'scam-2': {
      messageText:
        'Omba haraka! Kompyuta mpakato za bure + mafunzo ya uhamiaji Kanada kwa wahitimu wa Kidato cha Nne. Jaza fomu kwenye http://bit.ly/kakuma-free-grant-2026 na upakie picha ya mbele/nyuma ya Kitambulisho cha Mkimbizi.',
      redFlags: [
        'Kiungo kifupi cha bit.ly kinachoficha anwani halisi',
        'Inachanganya ahadi zisizo halisi za "kompyuta za bure + uhamiaji"',
        'Inakusanya picha za Vitambulisho vya Wakimbizi kwa wizi wa utambulisho',
      ],
      lesson:
        'Wezi wa utambulisho hutumia viungo bandia vya uhamiaji kukusanya nakala za vitambulisho vya wakimbizi.',
    },
    'scam-3': {
      messageText:
        'Kakuma Bridge: Unastahili Mafunzo ya Ufundi wa Sola (#KB-402). Nafasi 12 zimebaki. Fungua lango la Kakuma Bridge kuomba. Hakuna ada.',
      lesson:
        'Arifa rasmi hukuelekeza kuingia kwenye mfumo uliothibitishwa kwa kutumia kumbukumbu, hazidai fedha, na haziombi picha za vitambulisho kwa SMS.',
    },
    'scam-4': {
      messageText:
        'Mpendwa Afisa, mimi ni kutoka Bodi ya Elimu ya Kambi. Tafadhali tuma faili yako yote ya Excel yenye namba za simu za wanafunzi na vitambulisho vya wakimbizi kwenye Gmail hii tuvihakiki.',
      redFlags: [
        'Anadai mamlaka rasmi akitumia anwani ya bure ya @gmail.com',
        'Anataka kuvunja ulinzi wa faragha na kutoa taarifa binafsi za wanafunzi',
      ],
      lesson:
        'Mashirika hayapaswi kamwe kutuma namba za wanafunzi au vitambulisho kwa barua pepe zisizothibitishwa.',
    },
    'scam-5': {
      messageText:
        'Habari mratibu, tafadhali weka namba yako binafsi ya WhatsApp na namba ya lango la ofisi ya NGO kwenye ubao wa matangazo ili wanafunzi wakupigie moja kwa moja.',
      redFlags: [
        'Inaanika namba za wahudumu kwa usumbufu, uigaji wa utambulisho na utapeli',
        'Inawawezesha matapeli kuiga picha ya mratibu na kuwatapeli wanafunzi',
      ],
      lesson:
        'Ulinganishaji wa siri hulinda mashirika kwa kuficha majina na namba za wahudumu huku nafasi zikijazwa kwa usahihi.',
    },
    'scam-6': {
      messageText:
        'Ulinganisho wa Ustahiki: Njia ya Afya ya Jamii na Rekodi za Kidijitali (#KB-415). Daraja lako la KCSE C- linakidhi vigezo. Ingia kwenye akaunti yako kukagua mahitaji na kutuma maombi.',
      lesson:
        'Hakuna malipo ya haraka, hakuna viungo vya mashaka, na inakuhimiza kuingia kwenye lango rasmi.',
    },
  },
  ar: {
    'scam-1': {
      messageText:
        'مبروك! تم اختيارك لمنحة UNHCR-DAFI الجامعية الكاملة 2026. ادفع رسوم تسجيل 1,850 شلن عبر Paybill 522522 قبل الساعة 5 مساءً اليوم وإلا سيذهب المقعد لغيرك.',
      redFlags: [
        'تطلب دفع مبلغ مالي 1,850 شلن عبر M-Pesa',
        'تستخدم ضغط الوقت الوهمي (قبل 5 مساءً)',
        'مرسلة من رقم هاتف شخصي غير موثق',
      ],
      lesson:
        'المنح الحقيقية في كاكوما لا تطلب أبداً رسوم تقديم أو تسجيل عبر Paybill أو أرقام شخصية.',
    },
    'scam-2': {
      messageText:
        'قدّم بسرعة! حواسيب مجانية + تدريب إعادة توطين إلى كندا لخريجي الثانوية. عبئ النموذج على http://bit.ly/kakuma-free-grant-2026 وارفع صورة وجه/خلفية بطاقة اللاجئ.',
      redFlags: [
        'رابط مختصر bit.ly يخفي الموقع الحقيقي',
        'يجمع وعوداً خيالية مثل حواسيب مجانية + إعادة توطين',
        'يجمع صور بطاقات اللاجئين لسرقة الهوية',
      ],
      lesson:
        'يستخدم لصوص الهوية روابط إعادة توطين مزيفة لجمع نسخ بطاقات اللاجئين واستغلالها.',
    },
    'scam-3': {
      messageText:
        'جسر كاكوما: أنت مؤهل لدورة تأهيل الطاقة الشمسية (#KB-402). تبقى 12 مقعداً. افتح بوابة جسر كاكوما للتقديم. مجاناً بالكامل.',
      lesson:
        'التنبيهات الرسمية توجهك لتسجيل الدخول للمنصة الموثقة برمز مرجعي، ولا تطلب مالاً أو صور وثائق عبر SMS.',
    },
    'scam-4': {
      messageText:
        'عزيزي المنسق، أنا من مجلس التعليم بالمخيم. يرجى تصدير ملف Excel الكامل بأرقام هواتف الطلاب وبطاقات اللاجئين وإرساله إلى بريد Gmail هذا للتحقق.',
      redFlags: [
        'يدعي صفة رسمية باستخدام بريد مجاني @gmail.com',
        'يطلب تجاوز حماية الخصوصية وتصدير بيانات الطلاب الحساسة',
      ],
      lesson:
        'يجب على المنظمات عدم تصدير أرقام الطلاب أو وثائقهم أبداً إلى عناوين بريد غير موثقة.',
    },
    'scam-5': {
      messageText:
        'مرحباً منسق البرنامج، يرجى نشر رقم واتساب الشخصي ورقم بوابة مكتب المنظمة على لوحة الإعلانات ليتمكن الطلاب من مراسلتك مباشرة.',
      redFlags: [
        'يعرّض أرقام الموظفين للإزعاج والانتحال والاحتيال',
        'يسمح للمحتالين بنسخ صورة المنسق وخداع الطلاب',
      ],
      lesson:
        'تحمي المطابقة السرية المنظمات بإخفاء أسماء الموظفين وأرقامهم مع ملء المقاعد بدقة.',
    },
    'scam-6': {
      messageText:
        'تطابق أهلية: مسار صحة المجتمع والسجلات الرقمية (#KB-415). درجتك C- تستوفي الشروط. سجل الدخول لحسابك لمراجعة المتطلبات والتقديم.',
      lesson:
        'لا توجد رسوم مستعجلة ولا روابط مشبوهة، وتدعوك للدخول عبر البوابة الرسمية.',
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
