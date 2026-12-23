import certificateIcon from "../assets/icons/services/Certificate.svg";
import consultationIcon from "../assets/icons/services/Consultation.svg";
import courseIcon from "../assets/icons/services/Course.svg";
import letterIcon from "../assets/icons/services/Letter.svg";
import scholarshipIcon from "../assets/icons/services/Scholarship.svg";

export const TOTAL_SERVICES_COUNT = 8;

export const SERVICE_CATEGORIES = [
  { key: "all", labelKey: "services.categories.all" },
  { key: "educational", labelKey: "services.categories.educational" },
  { key: "financial", labelKey: "services.categories.financial" },
  { key: "documents", labelKey: "services.categories.documents" },
  { key: "bookings", labelKey: "services.categories.bookings" },
];

export const SERVICES = [
  {
    id: 1,
    index: "01",
    slug: "excellence-scholarship",
    category: "educational",
    isActive: true,
    isFeatured: true,
    popularity: 100,
    responseDays: 10,
    icon: scholarshipIcon,
    title: {
      ar: "منحة التفوق الدراسي",
      en: "Excellence Scholarship",
    },
    description: {
      ar: "منح دراسية للطلاب المتفوقين لتغطية جزء من رسوم الدراسة الجامعية أو المدرسية للعام الحالي، دعماً للتميّز الأكاديمي.",
      en: "Scholarships for outstanding students covering part of university or school tuition for the current academic year.",
    },
    longDescription: {
      ar: "تقدّم المؤسسة منحاً دراسية للطلاب المتفوقين لتغطية جزء من رسوم الدراسة الجامعية أو المدرسية للعام الدراسي الحالي، بهدف دعم التميّز الأكاديمي وتشجيع الطلاب على مواصلة تحصيلهم. تُمنح المنحة لمرة واحدة في العام وتغطي حتى 75% من الرسوم.",
      en: "The foundation awards scholarships to high-achieving students to cover a portion of their school or university tuition for the current academic year, supporting academic excellence and encouraging continued achievement. Awarded once a year, covering up to 75% of tuition fees.",
    },
    responseTime: {
      ar: "الرد خلال 10 أيام عمل",
      en: "Response within 10 working days",
    },
    responseDuration: {
      ar: "10 أيام عمل",
      en: "10 working days",
    },
    audience: {
      ar: "طلاب المدارس والجامعات",
      en: "School & university students",
    },
    deadline: {
      ar: "31 ديسمبر 2026",
      en: "December 31, 2026",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "أن يكون المتقدم طالباً مسجّلاً في مدرسة أو جامعة معتمدة للعام الحالي.",
        en: "The applicant must be enrolled in an accredited school or university for the current year.",
      },
      {
        ar: "ألا يقل المعدل التراكمي عن 85% أو ما يعادله.",
        en: "A cumulative GPA of at least 85% or equivalent.",
      },
      {
        ar: "ألا يكون مستفيداً من منحة أخرى للعام نفسه.",
        en: "Not currently receiving another scholarship for the same year.",
      },
      {
        ar: "تقديم الطلب خلال فترة التقديم المعلنة.",
        en: "Submitting the application within the announced window.",
      },
    ],
    requiredDocuments: [
      {
        format: "PDF",
        title: { ar: "كشف العلامات", en: "Academic transcript" },
        subtitle: { ar: "آخر فصل دراسي", en: "Latest semester" },
      },
      {
        format: "PDF",
        title: { ar: "إثبات القيد", en: "Enrollment proof" },
        subtitle: { ar: "من المدرسة أو الجامعة", en: "From school or university" },
      },
      {
        format: "PDF",
        title: { ar: "خطاب توصية", en: "Recommendation letter" },
        subtitle: { ar: "من مدرّس أو مشرف أكاديمي", en: "From a teacher or advisor" },
      },
    ],
    documentsNote: {
      ar: "+ رسالة تعريفية قصيرة (اختيارية) تُكتب في نموذج الطلب.",
      en: "+ A short introductory note (optional) written inside the request form.",
    },
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "المراجعة والتدقيق", en: "Review & verification" },
        duration: { ar: "3 - 7 أيام", en: "3 - 7 days" },
      },
      {
        title: { ar: "صدور القرار", en: "Final decision" },
        duration: { ar: "حتى 10 أيام عمل", en: "Up to 10 working days" },
      },
    ],
  },
  {
    id: 2,
    index: "02",
    slug: "training-course-enrollment",
    category: "educational",
    isActive: true,
    isFeatured: false,
    popularity: 90,
    responseDays: 3,
    icon: courseIcon,
    title: {
      ar: "التسجيل في دورة تدريبية",
      en: "Training course enrollment",
    },
    description: {
      ar: "سجّل في دورات المؤسسة التخصصية والمهارية.",
      en: "Enroll in the foundation's specialized and skills courses.",
    },
    longDescription: {
      ar: "تتيح هذه الخدمة التقدم بطلب للانضمام إلى الدورات التدريبية التخصصية والمهارية التي تطلقها المؤسسة في مجالات التقنية، اللغات، وتطوير الذات بإشراف مدربين معتمدين.",
      en: "Apply to join specialized and skills-based training courses hosted by the foundation across technology, languages, and personal development, led by certified trainers.",
    },
    responseTime: {
      ar: "الرد خلال 3 أيام",
      en: "Response within 3 days",
    },
    responseDuration: {
      ar: "3 أيام عمل",
      en: "3 working days",
    },
    audience: {
      ar: "الشباب والطلاب (16+)",
      en: "Youth & students (16+)",
    },
    deadline: {
      ar: "مفتوح طوال العام",
      en: "Open year-round",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "الالتزام بحضور ما لا يقل عن 80% من جلسات الدورة.",
        en: "Commitment to attend at least 80% of course sessions.",
      },
      {
        ar: "استيفاء المتطلبات التمهيدية المعلنة للدورة المختارة إن وُجدت.",
        en: "Meeting any stated prerequisites for the chosen course.",
      },
    ],
    requiredDocuments: [
      {
        format: "PDF",
        title: { ar: "السيرة الذاتية", en: "Curriculum vitae" },
        subtitle: { ar: "محدّثة وبصيغة مختصرة", en: "Up to date and concise" },
      },
      {
        format: "PDF",
        title: { ar: "شهادات سابقة", en: "Prior certificates" },
        subtitle: { ar: "اختيارية — في نفس المجال", en: "Optional — related field" },
      },
    ],
    documentsNote: {
      ar: "+ اذكر اسم الدورة المطلوبة داخل حقل تفاصيل الطلب.",
      en: "+ Mention the desired course name in the request details field.",
    },
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "فرز المقاعد", en: "Seat screening" },
        duration: { ar: "1 - 2 يوم", en: "1 - 2 days" },
      },
      {
        title: { ar: "تأكيد القبول", en: "Confirmation" },
        duration: { ar: "حتى 3 أيام عمل", en: "Up to 3 working days" },
      },
    ],
  },
  {
    id: 3,
    index: "03",
    slug: "completion-certificate",
    category: "documents",
    isActive: true,
    isFeatured: false,
    popularity: 85,
    responseDays: 2,
    icon: certificateIcon,
    title: {
      ar: "طلب شهادة إتمام",
      en: "Completion certificate",
    },
    description: {
      ar: "احصل على شهادة رسمية معتمدة لدورة أنهيتها.",
      en: "Get an official certificate for a course you completed.",
    },
    longDescription: {
      ar: "يمكن للمتدربين الذين أتموا بنجاح إحدى دورات أو برامج المؤسسة طلب إصدار شهادة إتمام رسمية معتمدة بصيغة إلكترونية أو ورقية.",
      en: "Trainees who have successfully completed a foundation course or program can request an official completion certificate in digital or printed format.",
    },
    responseTime: {
      ar: "الرد خلال يومين",
      en: "Response within 2 days",
    },
    responseDuration: {
      ar: "يومي عمل",
      en: "2 working days",
    },
    audience: {
      ar: "خريجو دورات المؤسسة",
      en: "Foundation course graduates",
    },
    deadline: {
      ar: "متاحة دائماً",
      en: "Always available",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "إتمام جميع متطلبات الدورة واجتياز التقييم النهائي.",
        en: "Completing all course requirements and passing the final assessment.",
      },
      {
        ar: "تحقيق نسبة الحضور المطلوبة.",
        en: "Meeting the minimum attendance requirement.",
      },
    ],
    requiredDocuments: [
      {
        format: "PDF",
        title: { ar: "مستند المشروع النهائي", en: "Final project document" },
        subtitle: { ar: "إن كان مطلوباً في الدورة", en: "If required by the course" },
      },
    ],
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "التحقق من السجل", en: "Record check" },
        duration: { ar: "يوم واحد", en: "1 day" },
      },
      {
        title: { ar: "إصدار الشهادة", en: "Issuance" },
        duration: { ar: "حتى يومي عمل", en: "Up to 2 working days" },
      },
    ],
  },
  {
    id: 4,
    index: "04",
    slug: "academic-consultation",
    category: "bookings",
    isActive: true,
    isFeatured: false,
    popularity: 75,
    responseDays: 5,
    icon: consultationIcon,
    title: {
      ar: "استشارة أكاديمية",
      en: "Academic consultation",
    },
    description: {
      ar: "جلسة إرشاد فردية مع مستشار أكاديمي مختص.",
      en: "A one-to-one session with an academic advisor.",
    },
    longDescription: {
      ar: "احجز جلسة إرشاد فردية لمناقشة اختيار التخصص الجامعي، التخطيط للمسار الدراسي، أو التحضير للتقديم على المنح والبرامج الأكاديمية.",
      en: "Book a one-to-one advising session to discuss choosing a major, planning your academic path, or preparing applications for scholarships and programs.",
    },
    responseTime: {
      ar: "الرد خلال 5 أيام",
      en: "Response within 5 days",
    },
    responseDuration: {
      ar: "5 أيام عمل",
      en: "5 working days",
    },
    audience: {
      ar: "طلاب الثانوي والجامعات",
      en: "High school & university students",
    },
    deadline: {
      ar: "متاحة دائماً",
      en: "Always available",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "توضيح محور الاستشارة والأوقات المفضلة في تفاصيل الطلب.",
        en: "Specifying the consultation topic and preferred times in the request.",
      },
    ],
    requiredDocuments: [
      {
        format: "PDF",
        title: { ar: "ملخص أكاديمي", en: "Academic summary" },
        subtitle: { ar: "اختياري — كشف درجات أو خطة", en: "Optional — transcript or plan" },
      },
    ],
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "تنسيق الموعد", en: "Scheduling" },
        duration: { ar: "2 - 4 أيام", en: "2 - 4 days" },
      },
      {
        title: { ar: "تأكيد الجلسة", en: "Session confirmed" },
        duration: { ar: "حتى 5 أيام عمل", en: "Up to 5 working days" },
      },
    ],
  },
  {
    id: 5,
    index: "05",
    slug: "recommendation-letter",
    category: "documents",
    isActive: true,
    isFeatured: false,
    popularity: 70,
    responseDays: 7,
    icon: letterIcon,
    title: {
      ar: "خطاب توصية رسمي",
      en: "Recommendation letter",
    },
    description: {
      ar: "خطاب صادر عن المؤسسة للجامعات وجهات العمل.",
      en: "Issued by the foundation for universities and employers.",
    },
    longDescription: {
      ar: "تصدر المؤسسة خطابات توصية رسمية للمستفيدين والمتدربين المتميزين لدعم طلباتهم في الجامعات أو المنح أو فرص التدريب والعمل.",
      en: "The foundation issues official recommendation letters for distinguished trainees and beneficiaries supporting applications to universities, scholarships, or jobs.",
    },
    responseTime: {
      ar: "الرد خلال 7 أيام",
      en: "Response within 7 days",
    },
    responseDuration: {
      ar: "7 أيام عمل",
      en: "7 working days",
    },
    audience: {
      ar: "المتدربون والمتطوعون",
      en: "Trainees & volunteers",
    },
    deadline: {
      ar: "متاحة دائماً",
      en: "Always available",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "المشاركة الفعّالة في دورة أو نشاط واحد على الأقل داخل المؤسسة.",
        en: "Active participation in at least one foundation course or program.",
      },
    ],
    requiredDocuments: [
      {
        format: "PDF",
        title: { ar: "السيرة الذاتية", en: "Curriculum vitae" },
        subtitle: { ar: "مع ذكر الجهة الموجّه لها الخطاب", en: "Include recipient details" },
      },
      {
        format: "PDF",
        title: { ar: "شهادة مشاركة سابقة", en: "Participation certificate" },
        subtitle: { ar: "من أحد برامج المؤسسة", en: "From a foundation program" },
      },
    ],
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "صياغة الخطاب", en: "Drafting" },
        duration: { ar: "3 - 5 أيام", en: "3 - 5 days" },
      },
      {
        title: { ar: "الاعتماد والتسليم", en: "Approval & delivery" },
        duration: { ar: "حتى 7 أيام عمل", en: "Up to 7 working days" },
      },
    ],
  },
  {
    id: 6,
    index: "06",
    slug: "specialized-workshop",
    category: "educational",
    isActive: true,
    isFeatured: false,
    popularity: 65,
    responseDays: 4,
    icon: courseIcon,
    title: {
      ar: "التسجيل في ورشة عمل",
      en: "Specialized workshop registration",
    },
    description: {
      ar: "شارك في ورشات عملية مكثفة بإشراف مدربين مختصين.",
      en: "Join hands-on workshops led by experienced trainers.",
    },
    longDescription: {
      ar: "ورشات عملية قصيرة ومكثفة تركز على تطبيقات واقعية ومهارات مطلوبة في سوق العمل، متاحة للأعضاء ضمن مقاعد محدودة.",
      en: "Short, intensive hands-on workshops focused on practical applications and in-demand skills, available to members with limited seating.",
    },
    responseTime: {
      ar: "الرد خلال 4 أيام",
      en: "Response within 4 days",
    },
    responseDuration: {
      ar: "4 أيام عمل",
      en: "4 working days",
    },
    audience: {
      ar: "جميع الأعضاء",
      en: "All members",
    },
    deadline: {
      ar: "حسب جدول الورشات",
      en: "Per workshop schedule",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "إبداء الاهتمام الجاد بموضوع الورشة والالتزام بموعدها.",
        en: "Genuine interest in the workshop topic and commitment to attend.",
      },
    ],
    requiredDocuments: [],
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "مراجعة التسجيل", en: "Review" },
        duration: { ar: "1 - 3 أيام", en: "1 - 3 days" },
      },
      {
        title: { ar: "تأكيد المقعد", en: "Seat confirmed" },
        duration: { ar: "حتى 4 أيام عمل", en: "Up to 4 working days" },
      },
    ],
  },
  {
    id: 7,
    index: "07",
    slug: "financial-aid-request",
    category: "financial",
    isActive: true,
    isFeatured: false,
    popularity: 60,
    responseDays: 10,
    icon: scholarshipIcon,
    title: {
      ar: "طلب مساعدة مالية",
      en: "Financial aid request",
    },
    description: {
      ar: "دعم مالي مخصص للطلاب المستوفين لشروط الإعانة الدراسية.",
      en: "Targeted financial support for eligible students.",
    },
    longDescription: {
      ar: "تقدّم المؤسسة دعماً مالياً جزئياً للمساهمة في تغطية المستلزمات الدراسية أو الرسوم الأساسية للطلاب المستوفين لمعايير اللجنة المختصة.",
      en: "The foundation offers partial financial assistance to help cover essential study materials or core tuition costs for students meeting committee criteria.",
    },
    responseTime: {
      ar: "الرد خلال 10 أيام عمل",
      en: "Response within 10 working days",
    },
    responseDuration: {
      ar: "10 أيام عمل",
      en: "10 working days",
    },
    audience: {
      ar: "الطلاب المستوفون للشروط",
      en: "Eligible students",
    },
    deadline: {
      ar: "15 يناير 2027",
      en: "January 15, 2027",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "إثبات الاستمرار في الدراسة للعام الدراسي الحالي.",
        en: "Proof of active enrollment for the current academic year.",
      },
      {
        ar: "شرح واضح لطبيعة الاحتياج الدراسي داخل الطلب.",
        en: "Clear explanation of the educational need in the request.",
      },
    ],
    requiredDocuments: [
      {
        format: "PDF",
        title: { ar: "إثبات القيد", en: "Enrollment proof" },
        subtitle: { ar: "حديث ومصدّق", en: "Recent and stamped" },
      },
      {
        format: "PDF",
        title: { ar: "مستند داعم", en: "Supporting document" },
        subtitle: { ar: "بيان رسوم أو مستلزمات", en: "Fee or supply statement" },
      },
    ],
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "دراسة اللجنة", en: "Committee review" },
        duration: { ar: "4 - 8 أيام", en: "4 - 8 days" },
      },
      {
        title: { ar: "صدور القرار", en: "Final decision" },
        duration: { ar: "حتى 10 أيام عمل", en: "Up to 10 working days" },
      },
    ],
  },
  {
    id: 8,
    index: "08",
    slug: "study-hall-booking",
    category: "bookings",
    isActive: true,
    isFeatured: false,
    popularity: 55,
    responseDays: 1,
    icon: consultationIcon,
    title: {
      ar: "حجز قاعة دراسة",
      en: "Study hall booking",
    },
    description: {
      ar: "احجز مساحة هادئة للدراسة الفردية أو الجماعية في مقر المؤسسة.",
      en: "Reserve a quiet space for individual or group study.",
    },
    longDescription: {
      ar: "توفّر المؤسسة قاعات دراسة مجهّزة وهادئة يمكن للأعضاء حجزها مسبقاً للدراسة الفردية أو جلسات العمل الجماعي ومناقشة المشاريع.",
      en: "The foundation provides quiet, equipped study halls that members can reserve in advance for solo study, group work, or project discussions.",
    },
    responseTime: {
      ar: "الرد خلال يوم عمل",
      en: "Response within 1 working day",
    },
    responseDuration: {
      ar: "يوم عمل",
      en: "1 working day",
    },
    audience: {
      ar: "جميع الأعضاء",
      en: "All members",
    },
    deadline: {
      ar: "متاحة يومياً",
      en: "Available daily",
    },
    fees: {
      ar: "مجانية",
      en: "Free",
    },
    eligibility: [
      {
        ar: "تحديد التاريخ والوقت وعدد الأشخاص في تفاصيل الطلب.",
        en: "Specify date, time, and number of attendees in the request.",
      },
      {
        ar: "الالتزام بقواعد الهدوء والنظافة داخل القاعة.",
        en: "Adhere to quiet and cleanliness rules inside the hall.",
      },
    ],
    requiredDocuments: [],
    responseSteps: [
      {
        title: { ar: "تقديم الطلب", en: "Submission" },
        duration: { ar: "فوري", en: "Instant" },
      },
      {
        title: { ar: "التحقق من التوفر", en: "Availability check" },
        duration: { ar: "بضع ساعات", en: "A few hours" },
      },
      {
        title: { ar: "تأكيد الحجز", en: "Booking confirmed" },
        duration: { ar: "حتى يوم عمل", en: "Up to 1 working day" },
      },
    ],
  },
];

export const FEATURED_SERVICES = SERVICES.slice(0, 5);