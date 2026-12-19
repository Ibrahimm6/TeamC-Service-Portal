import certificateIcon from "../assets/icons/services/Certificate.svg";
import consultationIcon from "../assets/icons/services/Consultation.svg";
import courseIcon from "../assets/icons/services/Course.svg";
import letterIcon from "../assets/icons/services/Letter.svg";
import scholarshipIcon from "../assets/icons/services/Scholarship.svg";

export const TOTAL_SERVICES_COUNT = 8;

export const FEATURED_SERVICES = [
  {
    id: 1,
    index: "01",
    slug: "excellence-scholarship",
    isFeatured: true,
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
    isFeatured: false,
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
    isFeatured: false,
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
    isFeatured: false,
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
    isFeatured: false,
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
];