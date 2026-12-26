import environment from "../../environment";
import {
  clearAuthSession,
  getRefreshToken,
  setAuthTokens,
  setStoredUser,
  updateAuthTokens,
} from "../../helpers/authStorage";
import { GET, POST } from "../http.service";

const PUBLIC_FORM_CONFIG = { skipAuth: true, silentError: true };

export const register = (payload) =>
  POST(environment.register, payload, PUBLIC_FORM_CONFIG);

export const verifyEmail = (payload) =>
  POST(environment.verifyEmail, payload, PUBLIC_FORM_CONFIG);

export const resendVerification = (payload) =>
  POST(environment.resendVerification, payload, PUBLIC_FORM_CONFIG);

export const login = async (payload, remember = true) => {
  const response = await POST(environment.login, payload, PUBLIC_FORM_CONFIG);

  if (response.status === 200) {
    const result = response.data?.data;
    const access = result?.tokens?.access;
    const refresh = result?.tokens?.refresh;
    const user = result?.user || null;

    if (access) {
      setAuthTokens({ access, refresh }, remember);
    }
    if (user) {
      setStoredUser(user);
    }
  }

  return response;
};

export const refreshAuthToken = async () => {
  const refresh = getRefreshToken();
  if (!refresh) return null;

  const response = await POST(
    environment.refresh,
    { refresh },
    PUBLIC_FORM_CONFIG,
  );

  if (response.status === 200) {
    const result = response.data?.data;
    const access = result?.access;
    const newRefresh = result?.refresh;

    if (access) {
      updateAuthTokens({ access, refresh: newRefresh });
      return access;
    }
  }

  return null;
};

export const logout = async () => {
  const refresh = getRefreshToken();
  let response = { status: 200, data: null };

  if (refresh) {
    response = await POST(
      environment.logout,
      { refresh },
      { silentError: true },
    );
  }

  clearAuthSession();
  return response;
};

export const forgotPassword = (payload) =>
  POST(environment.forgotPassword, payload, PUBLIC_FORM_CONFIG);

export const resendForgotPassword = (payload) =>
  POST(environment.resendForgotPassword, payload, PUBLIC_FORM_CONFIG);

export const resetPassword = (payload) =>
  POST(environment.resetPassword, payload, PUBLIC_FORM_CONFIG);

export const getCurrentUser = () => GET(environment.me);

export const changePassword = (payload) =>
  POST(environment.changePassword, payload, { silentError: true });
