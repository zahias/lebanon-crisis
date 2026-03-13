export interface Step {
  title_ar: string
  title_en: string
  body_ar: string
  body_en: string
  phone?: string
  phone_label_ar?: string
  phone_label_en?: string
  url?: string
  url_label_ar?: string
  url_label_en?: string
  fallback_ar?: string
  fallback_en?: string
  is_free: boolean
  whatsapp_ar: string
  whatsapp_en: string
}

export interface Sequence {
  id: string
  steps: Step[]
}

export const sequences: Sequence[] = [
  // Scenario 1: has shelter + needs medical
  {
    id: 'shelter_medical',
    steps: [
      {
        title_ar: 'اتصل بخط الصحة للنازحين',
        title_en: 'Call the Displaced Health Line',
        body_ar: 'وزارة الصحة العامة — خط مجاني مخصص للنازحين اللبنانيين. يوجهونك لأقرب مركز صحي مفتوح.',
        body_en: 'Ministry of Public Health — free line dedicated to displaced Lebanese. They direct you to the nearest open health facility.',
        phone: '1787',
        phone_label_ar: 'خط الصحة المجاني',
        phone_label_en: 'Free Health Line',
        is_free: true,
        whatsapp_ar: 'الخطوة ١: اتصل بـ ١٧٨٧ — خط وزارة الصحة المجاني للنازحين اللبنانيين. يوجهونك للأطباء.',
        whatsapp_en: 'Step 1: Call 1787 — free MoPH line for displaced Lebanese. They guide you to doctors.',
      },
      {
        title_ar: 'عيادات MSF المجانية',
        title_en: 'MSF Free Walk-in Clinics',
        body_ar: 'أطباء بلا حدود تُشغّل عيادات مجانية مفتوحة للجميع — لا تحتاج وثائق. المواقع: برج حمود، عرسال، بارجا، صيدا، بسينه، طرابلس.',
        body_en: 'Médecins Sans Frontières runs free clinics open to all — no documents needed. Locations: Bourj Hammoud, Arsal, Barja, Saida, Bebnine, Tripoli.',
        fallback_ar: 'إذا لم تجد العيادة، عُد للخطوة ١ واطلب التوجيه.',
        fallback_en: 'If no clinic nearby, return to step 1 and ask for directions.',
        is_free: true,
        whatsapp_ar: 'الخطوة ٢: عيادات MSF المجانية في برج حمود / عرسال / بارجا / صيدا / بسينه / طرابلس. لا وثائق مطلوبة.',
        whatsapp_en: 'Step 2: MSF free clinics in Bourj Hammoud / Arsal / Barja / Saida / Bebnine / Tripoli. No documents needed.',
      },
      {
        title_ar: 'إسعاف إذا كانت حالة طارئة',
        title_en: 'Ambulance for emergencies',
        body_ar: 'إذا كانت الحالة طارئة لا تتحمل الانتظار، اتصل بإسعاف الصليب الأحمر اللبناني مجاناً.',
        body_en: 'If the situation is an emergency that cannot wait, call the Lebanese Red Cross ambulance for free.',
        phone: '140',
        phone_label_ar: 'إسعاف الصليب الأحمر',
        phone_label_en: 'LRC Ambulance',
        is_free: true,
        whatsapp_ar: 'الخطوة ٣: إذا طارئ — اتصل بإسعاف الصليب الأحمر ١٤٠. مجاني على مدار الساعة.',
        whatsapp_en: 'Step 3: If emergency — call LRC Ambulance 140. Free, 24/7.',
      },
    ],
  },

  // Scenario 2: has shelter + no medical need
  {
    id: 'shelter_no_medical',
    steps: [
      {
        title_ar: 'سجّل في بوابة الدعم الاجتماعي',
        title_en: 'Register on the Social Support Portal',
        body_ar: 'وزارة الشؤون الاجتماعية — ٨١٦٬٧٠٠ لبناني سجّلوا بالفعل. التسجيل يُفتح لك المساعدات الحكومية.',
        body_en: 'Ministry of Social Affairs — 816,700 Lebanese already registered. Registration unlocks government assistance.',
        url: 'https://social.gov.lb',
        url_label_ar: 'موقع بوابة MOSA',
        url_label_en: 'MOSA Registration Portal',
        fallback_ar: 'إذا لم يعمل الموقع، اذهب لأقرب مركز MOSA أو اتصل بـ ١٧٦٠.',
        fallback_en: "If the website doesn't work, visit the nearest MOSA center or call 1760.",
        is_free: true,
        whatsapp_ar: 'الخطوة ١: سجّل في social.gov.lb — تقديم بطاقة هوية فقط، يُفتح لك المساعدات الحكومية.',
        whatsapp_en: 'Step 1: Register at social.gov.lb — ID only, unlocks government aid.',
      },
      {
        title_ar: 'اتصل بالصليب الأحمر للغذاء والمستلزمات',
        title_en: 'Call LRC for food and supplies',
        body_ar: 'الصليب الأحمر اللبناني يُوزع طعاماً وبطانيات ومستلزمات نظافة. اتصل بهم لمعرفة موعد ومكان التوزيع القريب منك.',
        body_en: 'Lebanese Red Cross distributes food, blankets, and hygiene kits. Call to find the nearest distribution near you.',
        phone: '1760',
        phone_label_ar: 'الصليب الأحمر اللبناني',
        phone_label_en: 'Lebanese Red Cross',
        is_free: true,
        whatsapp_ar: 'الخطوة ٢: اتصل بالصليب الأحمر ١٧٦٠ — توزيع غذاء وبطانيات ومستلزمات نظافة.',
        whatsapp_en: 'Step 2: Call LRC 1760 — food, blankets, and hygiene kit distribution.',
      },
      {
        title_ar: 'احفظ خط الصحة ١٧٨٧',
        title_en: 'Save the Health Line 1787',
        body_ar: 'خط وزارة الصحة مخصص للنازحين اللبنانيين. احفظه الآن في حال احتجت طبيباً لاحقاً — مجاني وعلى مدار الساعة.',
        body_en: 'MoPH health line is dedicated to displaced Lebanese. Save it now in case you need a doctor later — free and 24/7.',
        phone: '1787',
        phone_label_ar: 'خط الصحة — احفظه',
        phone_label_en: 'Health Line — save this',
        is_free: true,
        whatsapp_ar: 'الخطوة ٣: احفظ رقم ١٧٨٧ — خط وزارة الصحة المجاني للنازحين اللبنانيين.',
        whatsapp_en: 'Step 3: Save 1787 — free MoPH line for displaced Lebanese.',
      },
    ],
  },

  // Scenario 3: no shelter + needs medical
  {
    id: 'no_shelter_medical',
    steps: [
      {
        title_ar: 'اتصل بالصليب الأحمر الآن',
        title_en: 'Call Lebanese Red Cross now',
        body_ar: 'الصليب الأحمر اللبناني يتعامل مع المأوى والطوارئ الطبية في آنٍ واحد. أخبرهم بالاثنين معاً.',
        body_en: 'The LRC handles shelter placement and medical emergencies simultaneously. Tell them both needs at once.',
        phone: '140',
        phone_label_ar: 'الصليب الأحمر — إسعاف ومأوى',
        phone_label_en: 'LRC — Ambulance & Shelter',
        is_free: true,
        whatsapp_ar: 'الخطوة ١: اتصل بالصليب الأحمر ١٤٠ — معالجة الإصابات وإيجاد المأوى في الوقت ذاته.',
        whatsapp_en: 'Step 1: Call LRC 140 — they handle injuries and shelter placement at once.',
      },
      {
        title_ar: 'اذهب لأقرب مدرسة رسمية',
        title_en: 'Go to the nearest public school',
        body_ar: '٣٤٤ مدرسة رسمية مفتوحة كمراكز إيواء — جميعها يضم طواقم طبية أو إسعافية. لا تحتاج وثائق للدخول.',
        body_en: '344 public schools are open as shelters — all have medical or first-aid staff. No documents required to enter.',
        fallback_ar: 'إذا كانت المدرسة ممتلئة، اطلب من الموظف الإحالة لمركز آخر.',
        fallback_en: 'If the school is full, ask staff to refer you to the next center.',
        is_free: true,
        whatsapp_ar: 'الخطوة ٢: ٣٤٤ مدرسة رسمية مفتوحة كملاجئ مع طواقم إسعاف. لا وثائق مطلوبة.',
        whatsapp_en: 'Step 2: 344 public schools open as shelters with first-aid staff. No documents needed.',
      },
      {
        title_ar: 'عيادات MSF المجانية',
        title_en: 'MSF Free Walk-in Clinics',
        body_ar: 'أطباء بلا حدود — لا تحتاج وثائق. المواقع: برج حمود، عرسال، بارجا، صيدا، بسينه، طرابلس.',
        body_en: 'MSF walk-in clinics — no documents needed. Locations: Bourj Hammoud, Arsal, Barja, Saida, Bebnine, Tripoli.',
        is_free: true,
        whatsapp_ar: 'الخطوة ٣: عيادات MSF المجانية — برج حمود، عرسال، بارجا، صيدا، بسينه، طرابلس.',
        whatsapp_en: 'Step 3: MSF free clinics — Bourj Hammoud, Arsal, Barja, Saida, Bebnine, Tripoli.',
      },
    ],
  },

  // Scenario 4: no shelter + no medical need
  {
    id: 'no_shelter_no_medical',
    steps: [
      {
        title_ar: 'اتصل بالصليب الأحمر لإيجاد مأوى',
        title_en: 'Call LRC to find a shelter',
        body_ar: 'الصليب الأحمر اللبناني يعرف أي مراكز الإيواء لديها طاقة استيعابية في منطقتك. أخبرهم بمنطقتك.',
        body_en: 'The LRC knows which shelters have capacity in your district. Tell them your area.',
        phone: '1760',
        phone_label_ar: 'الصليب الأحمر',
        phone_label_en: 'Lebanese Red Cross',
        is_free: true,
        whatsapp_ar: 'الخطوة ١: اتصل بالصليب الأحمر ١٧٦٠ — يعرفون أين توجد مراكز الإيواء المتاحة في منطقتك.',
        whatsapp_en: 'Step 1: Call LRC 1760 — they know available shelter capacity in your district.',
      },
      {
        title_ar: 'اذهب لأقرب مدرسة رسمية أو بلدية',
        title_en: 'Go to the nearest public school or municipality',
        body_ar: '٣٤٤ مدرسة رسمية مفتوحة الآن كمياه وطعام ومأوى. يمكنك أيضاً التوجه لمبنى البلدية في منطقتك.',
        body_en: '344 public schools are open now with water, food, and sleeping space. You can also go to your local municipality building.',
        fallback_ar: 'إذا كانت ممتلئة، اطلب الإحالة لمركز آخر من أي موظف.',
        fallback_en: 'If full, ask any staff member to refer you to another center.',
        is_free: true,
        whatsapp_ar: 'الخطوة ٢: توجه لأقرب مدرسة رسمية — ٣٤٤ مدرسة مفتوحة الآن كملاجئ.',
        whatsapp_en: 'Step 2: Go to the nearest public school — 344 schools open as shelters now.',
      },
      {
        title_ar: 'سجّل في بوابة الشؤون الاجتماعية بعد الوصول',
        title_en: 'Register on Social Affairs portal once sheltered',
        body_ar: 'بعد أن تستقر في مكان آمن، سجّل في social.gov.lb لتحصل على المساعدات الحكومية. تحتاج فقط بطاقة الهوية.',
        body_en: 'Once you are settled somewhere safe, register at social.gov.lb to unlock government aid. You only need your ID card.',
        url: 'https://social.gov.lb',
        url_label_ar: 'بوابة الشؤون الاجتماعية',
        url_label_en: 'Social Affairs Portal',
        is_free: true,
        whatsapp_ar: 'الخطوة ٣: بعد الوصول للمأوى، سجّل في social.gov.lb لفتح المساعدات الحكومية.',
        whatsapp_en: 'Step 3: After reaching shelter, register at social.gov.lb to unlock government aid.',
      },
    ],
  },
]
