import certificateIcon from "../assets/icons/services/Certificate.svg";
import consultationIcon from "../assets/icons/services/Consultation.svg";
import courseIcon from "../assets/icons/services/Course.svg";
import letterIcon from "../assets/icons/services/Letter.svg";
import scholarshipIcon from "../assets/icons/services/Scholarship.svg";
import calendarIcon from "../assets/icons/UI/calendar.svg";
import { STATUS } from "../constants/statuses";

export const REQUESTS_PAGE_SIZE = 6;

export const REQUESTS = [
  {
    id: "REQ-2041",
    code: "#REQ-2041",
    serviceSlug: "excellence-scholarship",
    status: STATUS.MORE_INFO,
    icon: scholarshipIcon,
    submittedAt: "2026-12-12",
    serviceTitle: {
      ar: "منحة التفوق الدراسي",
      en: "Excellence Scholarship",
    },
    submittedLabel: {
      ar: "12 ديسمبر 2026",
      en: "Dec 12, 2026",
    },
    lastUpdate: {
      ar: "قبل ساعتين · سارة المحمد",
      en: "2 hours ago · Sara Al-Mohammad",
    },
  },
  {
    id: "REQ-2033",
    code: "#REQ-2033",
    serviceSlug: "recommendation-letter",
    status: STATUS.APPROVED,
    icon: letterIcon,
    submittedAt: "2026-12-08",
    serviceTitle: {
      ar: "خطاب توصية رسمي",
      en: "Recommendation letter",
    },
    submittedLabel: {
      ar: "8 ديسمبر 2026",
      en: "Dec 8, 2026",
    },
    lastUpdate: {
      ar: "صدر القرار في 13 ديسمبر",
      en: "Decision issued Dec 13",
    },
  },
  {
    id: "REQ-2029",
    code: "#REQ-2029",
    serviceSlug: "training-course-enrollment",
    status: STATUS.PENDING,
    icon: courseIcon,
    submittedAt: "2026-12-05",
    serviceTitle: {
      ar: "التسجيل في دورة تدريبية",
      en: "Training course enrollment",
    },
    submittedLabel: {
      ar: "5 ديسمبر 2026",
      en: "Dec 5, 2026",
    },
    lastUpdate: {
      ar: "قيد المراجعة لدى قسم التدريب",
      en: "Under review by Training",
    },
  },
  {
    id: "REQ-2017",
    code: "#REQ-2017",
    serviceSlug: "study-hall-booking",
    status: STATUS.REJECTED,
    icon: calendarIcon,
    submittedAt: "2026-11-28",
    serviceTitle: {
      ar: "حجز قاعة أو مختبر",
      en: "Hall or lab booking",
    },
    submittedLabel: {
      ar: "28 نوفمبر 2026",
      en: "Nov 28, 2026",
    },
    lastUpdate: {
      ar: "القاعة غير متاحة في الموعد",
      en: "Hall unavailable at that time",
    },
  },
  {
    id: "REQ-2009",
    code: "#REQ-2009",
    serviceSlug: "completion-certificate",
    status: STATUS.APPROVED,
    icon: certificateIcon,
    submittedAt: "2026-11-20",
    serviceTitle: {
      ar: "طلب شهادة إتمام",
      en: "Completion certificate",
    },
    submittedLabel: {
      ar: "20 نوفمبر 2026",
      en: "Nov 20, 2026",
    },
    lastUpdate: {
      ar: "الشهادة جاهزة للتحميل",
      en: "Certificate ready to download",
    },
  },
  {
    id: "REQ-1998",
    code: "#REQ-1998",
    serviceSlug: "academic-consultation",
    status: STATUS.PENDING,
    icon: consultationIcon,
    submittedAt: "2026-11-14",
    serviceTitle: {
      ar: "استشارة أكاديمية",
      en: "Academic consultation",
    },
    submittedLabel: {
      ar: "14 نوفمبر 2026",
      en: "Nov 14, 2026",
    },
    lastUpdate: {
      ar: "تم تعيين مستشار",
      en: "Advisor assigned",
    },
  },
  {
    id: "REQ-1985",
    code: "#REQ-1985",
    serviceSlug: "financial-aid-request",
    status: STATUS.MORE_INFO,
    icon: scholarshipIcon,
    submittedAt: "2026-11-09",
    serviceTitle: {
      ar: "طلب مساعدة مالية",
      en: "Financial aid request",
    },
    submittedLabel: {
      ar: "9 نوفمبر 2026",
      en: "Nov 9, 2026",
    },
    lastUpdate: {
      ar: "مطلوب إرفاق إثبات قيد محدّث",
      en: "Updated enrollment proof needed",
    },
  },
  {
    id: "REQ-1972",
    code: "#REQ-1972",
    serviceSlug: "specialized-workshop",
    status: STATUS.APPROVED,
    icon: courseIcon,
    submittedAt: "2026-11-02",
    serviceTitle: {
      ar: "التسجيل في ورشة عمل",
      en: "Specialized workshop registration",
    },
    submittedLabel: {
      ar: "2 نوفمبر 2026",
      en: "Nov 2, 2026",
    },
    lastUpdate: {
      ar: "تم تأكيد مقعدك في الورشة",
      en: "Workshop seat confirmed",
    },
  },
  {
    id: "REQ-1960",
    code: "#REQ-1960",
    serviceSlug: "completion-certificate",
    status: STATUS.APPROVED,
    icon: certificateIcon,
    submittedAt: "2026-10-24",
    serviceTitle: {
      ar: "طلب شهادة إتمام",
      en: "Completion certificate",
    },
    submittedLabel: {
      ar: "24 أكتوبر 2026",
      en: "Oct 24, 2026",
    },
    lastUpdate: {
      ar: "الشهادة جاهزة للتحميل",
      en: "Certificate ready to download",
    },
  },
  {
    id: "REQ-1951",
    code: "#REQ-1951",
    serviceSlug: "training-course-enrollment",
    status: STATUS.PENDING,
    icon: courseIcon,
    submittedAt: "2026-10-18",
    serviceTitle: {
      ar: "التسجيل في دورة تدريبية",
      en: "Training course enrollment",
    },
    submittedLabel: {
      ar: "18 أكتوبر 2026",
      en: "Oct 18, 2026",
    },
    lastUpdate: {
      ar: "بانتظار فرز المقاعد",
      en: "Awaiting seat screening",
    },
  },
  {
    id: "REQ-1944",
    code: "#REQ-1944",
    serviceSlug: "study-hall-booking",
    status: STATUS.APPROVED,
    icon: calendarIcon,
    submittedAt: "2026-10-10",
    serviceTitle: {
      ar: "حجز قاعة دراسة",
      en: "Study hall booking",
    },
    submittedLabel: {
      ar: "10 أكتوبر 2026",
      en: "Oct 10, 2026",
    },
    lastUpdate: {
      ar: "تم تأكيد الحجز",
      en: "Booking confirmed",
    },
  },
  {
    id: "REQ-1930",
    code: "#REQ-1930",
    serviceSlug: "recommendation-letter",
    status: STATUS.PENDING,
    icon: letterIcon,
    submittedAt: "2026-10-03",
    serviceTitle: {
      ar: "خطاب توصية رسمي",
      en: "Recommendation letter",
    },
    submittedLabel: {
      ar: "3 أكتوبر 2026",
      en: "Oct 3, 2026",
    },
    lastUpdate: {
      ar: "قيد صياغة الخطاب",
      en: "Letter being drafted",
    },
  },
];
