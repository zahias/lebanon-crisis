export type Lang = 'ar' | 'en'

const translations = {
  ar: {
    site_title: 'دليل الطوارئ — لبنان ٢٠٢٦',
    site_subtitle: 'للمواطنين اللبنانيين النازحين',
    not_alone: 'أنت لست وحدك',
    help_guide: 'سنرشدك خطوة بخطوة — أجب على ٣ أسئلة سريعة',
    switch_lang: 'EN',

    // Progress
    question_of: 'من ٣',

    // Q1
    q1_question: 'هل أنت بأمان الآن؟',
    q1_yes: 'نعم، أنا بأمان',
    q1_no: 'لا أو غير متأكد',

    // Q2
    q2_question: 'هل عندك مكان تنام فيه الليلة؟',
    q2_yes: 'نعم، عندي مأوى',
    q2_no: 'لا، أحتاج مأوى',

    // Q3
    q3_question: 'هل يحتاج أحد معك مساعدة طبية؟',
    q3_yes: 'نعم، نحتاج طبيباً',
    q3_no: 'لا، لسنا بحاجة',

    // Emergency
    emergency_title: 'اتصل الآن فوراً',
    emergency_subtitle: 'اضغط على الرقم مباشرة للاتصال',
    civil_defense: 'الدفاع المدني',
    lrc_ambulance: 'إسعاف الصليب الأحمر',
    safe_now: 'أنا بأمان الآن',

    // District
    district_title: 'أين أنت الآن؟',
    district_subtitle: 'اختر منطقتك لنعرض لك أقرب الخدمات',
    high_risk_warning: '⚠️ منطقة عالية الخطر',

    // Steps
    steps_title: 'خطواتك الآن',
    steps_subtitle: 'افعل هذه الخطوات بالترتيب',
    step_label: 'خطوة',
    free_badge: 'مجاناً',
    call_now: 'اتصل الآن',
    open_site: 'افتح الموقع',
    share_whatsapp: 'شارك عبر واتساب',
    if_no_answer: 'إذا لم ينجح هذا:',
    start_over: 'ابدأ من جديد',
    district_note_label: 'ملاحظة لمنطقتك',
    back: 'رجوع',

    // Bottom bar
    bar_title: 'أرقام الطوارئ:',
    bar_140: 'الإسعاف',
    bar_125: 'الدفاع المدني',
    bar_1787: 'الصحة',
    bar_icrc: 'مفقودون',

    // Today strip
    today_label: 'آخر تحديث اليوم',

    // Accessibility
    large_text: 'نص كبير',
    read_aloud: 'اقرأ بصوت',
  },
  en: {
    site_title: 'Emergency Guide — Lebanon 2026',
    site_subtitle: 'For Displaced Lebanese Citizens',
    not_alone: 'You are not alone',
    help_guide: 'Answer 3 quick questions — we will guide you step by step',
    switch_lang: 'ع',

    question_of: 'of 3',

    q1_question: 'Are you physically safe right now?',
    q1_yes: 'Yes, I am safe',
    q1_no: 'No / Not sure',

    q2_question: 'Do you have somewhere to sleep tonight?',
    q2_yes: 'Yes, I have shelter',
    q2_no: 'No, I need shelter',

    q3_question: 'Does anyone with you need medical help?',
    q3_yes: 'Yes, we need a doctor',
    q3_no: 'No, we are okay',

    emergency_title: 'Call immediately',
    emergency_subtitle: 'Tap the number to call directly',
    civil_defense: 'Civil Defense',
    lrc_ambulance: 'LRC Ambulance',
    safe_now: "I'm safe now",

    district_title: 'Where are you right now?',
    district_subtitle: 'Select your district to see the nearest services',
    high_risk_warning: '⚠️ High-risk area',

    steps_title: 'Your steps right now',
    steps_subtitle: 'Do these in order',
    step_label: 'Step',
    free_badge: 'Free',
    call_now: 'Call Now',
    open_site: 'Open website',
    share_whatsapp: 'Share via WhatsApp',
    if_no_answer: "If this doesn't work:",
    start_over: 'Start over',
    district_note_label: 'Note for your area',
    back: 'Back',

    bar_title: 'Emergency numbers:',
    bar_140: 'Ambulance',
    bar_125: 'Civil Defense',
    bar_1787: 'Health Line',
    bar_icrc: 'Missing',

    today_label: "Today's update",

    large_text: 'Large text',
    read_aloud: 'Read aloud',
  },
} as const

export function t(lang: Lang, key: keyof typeof translations.ar): string {
  return (translations[lang] as Record<string, string>)[key] ?? translations.ar[key] ?? key
}
