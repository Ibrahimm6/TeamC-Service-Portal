import * as Yup from "yup";

const PHONE_ALLOWED_REGEX = /^\+\d[\d\s]*$/;
const UPPERCASE_REGEX = /[A-Z]/;
const LOWERCASE_REGEX = /[a-z]/;
const DIGIT_REGEX = /\d/;
const SPECIAL_CHAR_REGEX = /[^A-Za-z0-9]/;
const OTP_REGEX = /^\d{6}$/;

const isValidPhone = (value) => {
  if (!value || !PHONE_ALLOWED_REGEX.test(value)) return false;
  const digitsCount = value.replace(/\D/g, "").length;
  return digitsCount >= 8 && digitsCount <= 15;
};

const getEmailField = (t) =>
  Yup.string()
    .trim()
    .required(t("validation.emailRequired"))
    .email(t("validation.emailInvalid"));

const getStrongPasswordField = (t) =>
  Yup.string()
    .required(t("validation.passwordRequired"))
    .min(8, t("validation.passwordMin", { min: 8 }))
    .matches(UPPERCASE_REGEX, t("validation.passwordUppercase"))
    .matches(LOWERCASE_REGEX, t("validation.passwordLowercase"))
    .matches(DIGIT_REGEX, t("validation.passwordNumber"))
    .matches(SPECIAL_CHAR_REGEX, t("validation.passwordSpecial"));

const getOtpField = (t) =>
  Yup.string()
    .required(t("validation.otpRequired"))
    .matches(OTP_REGEX, t("validation.otpInvalid"));

export const getPasswordStrength = (password = "") => {
  if (!password) {
    return { score: 0, levelKey: null, color: "var(--ink-200)" };
  }

  let passed = 0;
  if (password.length >= 8) passed += 1;
  if (UPPERCASE_REGEX.test(password)) passed += 1;
  if (LOWERCASE_REGEX.test(password)) passed += 1;
  if (DIGIT_REGEX.test(password)) passed += 1;
  if (SPECIAL_CHAR_REGEX.test(password)) passed += 1;

  const score = passed <= 1 ? 1 : passed === 2 ? 2 : passed === 5 ? 4 : 3;

  const levels = {
    1: { levelKey: "auth.passwordStrength.weak", color: "var(--danger)" },
    2: { levelKey: "auth.passwordStrength.fair", color: "var(--warning)" },
    3: { levelKey: "auth.passwordStrength.good", color: "var(--main-color)" },
    4: { levelKey: "auth.passwordStrength.strong", color: "var(--success)" },
  };

  return { score, ...levels[score] };
};

export const getLoginSchema = (t) =>
  Yup.object({
    email: getEmailField(t),
    password: Yup.string().required(t("validation.passwordRequired")),
    rememberMe: Yup.boolean(),
  });

export const getRegisterSchema = (t) =>
  Yup.object({
    fullName: Yup.string()
      .trim()
      .required(t("validation.fullNameRequired"))
      .min(3, t("validation.fullNameMin", { min: 3 }))
      .max(80, t("validation.fullNameMax", { max: 80 })),
    email: getEmailField(t),
    phone: Yup.string()
      .trim()
      .required(t("validation.phoneRequired"))
      .test("valid-phone", t("validation.phoneInvalid"), isValidPhone),
    password: getStrongPasswordField(t),
    confirmPassword: Yup.string()
      .required(t("validation.confirmPasswordRequired"))
      .oneOf([Yup.ref("password")], t("validation.passwordsMustMatch")),
    acceptTerms: Yup.boolean().oneOf([true], t("validation.termsRequired")),
  });

export const getVerifyEmailSchema = (t, requireEmail = false) =>
  Yup.object({
    email: requireEmail ? getEmailField(t) : Yup.string().trim(),
    code: getOtpField(t),
  });

export const getForgotPasswordSchema = (t) =>
  Yup.object({
    email: getEmailField(t),
  });

export const getResetPasswordSchema = (t, requireEmail = false) =>
  Yup.object({
    email: requireEmail ? getEmailField(t) : Yup.string().trim(),
    code: getOtpField(t),
    password: getStrongPasswordField(t),
    confirmPassword: Yup.string()
      .required(t("validation.confirmPasswordRequired"))
      .oneOf([Yup.ref("password")], t("validation.passwordsMustMatch")),
  });
