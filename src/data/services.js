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
    isFeatured: true,
    popularity: 100,
    responseDays: 10,
    icon: scholarshipIcon,
    title: {
      ar: "منحة التفوق الدراسي",
      en: "Excellence Scholarship",
    },
    description: {
      ar: "دعم رسوم الدراسة للطلاب المتفوقين للعام الدراسي الحالي، بتغطية تصل إلى 75% من الرسوم.",
      en: "Tuition support for outstanding students this academic year, covering up to 75% of fees.",
    },
    responseTime: {
      ar: "الرد خلال 10 أيام عمل",
      en: "Response within 10 working days",
    },
  },
  {
    id: 2,
    index: "02",
    slug: "training-course-enrollment",
    category: "educational",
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
    responseTime: {
      ar: "الرد خلال 3 أيام",
      en: "Response within 3 days",
    },
  },
  {
    id: 3,
    index: "03",
    slug: "completion-certificate",
    category: "documents",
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
    responseTime: {
      ar: "الرد خلال يومين",
      en: "Response within 2 days",
    },
  },
  {
    id: 4,
    index: "04",
    slug: "academic-consultation",
    category: "bookings",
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
    responseTime: {
      ar: "الرد خلال 5 أيام",
      en: "Response within 5 days",
    },
  },
  {
    id: 5,
    index: "05",
    slug: "recommendation-letter",
    category: "documents",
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
    responseTime: {
      ar: "الرد خلال 7 أيام",
      en: "Response within 7 days",
    },
  },
  {
    id: 6,
    index: "06",
    slug: "specialized-workshop",
    category: "educational",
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
    responseTime: {
      ar: "الرد خلال 4 أيام",
      en: "Response within 4 days",
    },
  },
  {
    id: 7,
    index: "07",
    slug: "financial-aid-request",
    category: "financial",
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
    responseTime: {
      ar: "الرد خلال 10 أيام عمل",
      en: "Response within 10 working days",
    },
  },
  {
    id: 8,
    index: "08",
    slug: "study-hall-booking",
    category: "bookings",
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
    responseTime: {
      ar: "الرد خلال يوم عمل",
      en: "Response within 1 working day",
    },
  },
];

export const FEATURED_SERVICES = SERVICES.slice(0, 5);
