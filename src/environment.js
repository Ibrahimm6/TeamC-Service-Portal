const rawApiUrl = import.meta.env.VITE_API_BASE_URL || "/api/v1";

const environment = {
  // Storage & Cookies Keys
  lang: "lang",
  TOKEN_KEY: "token",
  REFRESH_TOKEN_KEY: "refresh_token",
  USER_KEY: "isp_user",

  // Base API URL
  API_URL: rawApiUrl.replace(/\/+$/, ""),

  // Auth Endpoints (AUTH-01 -> AUTH-11)
  register: "auth/register/",
  verifyEmail: "auth/verify-email/",
  resendVerification: "auth/verify-email/resend/",
  login: "auth/login/",
  refresh: "auth/refresh/",
  logout: "auth/logout/",
  forgotPassword: "auth/password/forgot/",
  resendForgotPassword: "auth/password/forgot/resend/",
  resetPassword: "auth/password/reset/",
  me: "me/",
  changePassword: "auth/password/change/",
};

export default environment;
