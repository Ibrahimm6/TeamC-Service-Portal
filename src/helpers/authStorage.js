import { useSyncExternalStore } from "react";
import environment from "../environment";
import { getCookie, removeCookie, setCookie } from "./cookies";
import {
  getLocalStorage,
  removeLocalStorage,
  setLocalStorage,
} from "./local-storage";

export const AUTH_CHANGE_EVENT = "auth-change";
const ACCESS_KEY = environment.TOKEN_KEY;
const REFRESH_KEY = environment.REFRESH_TOKEN_KEY;
const USER_KEY = environment.USER_KEY;
const REMEMBER_KEY = "auth_remember";
const REFRESH_EXPIRES_DAYS = 7;

const notifyAuthChange = () => {
  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
};

const getCookieOptions = (remember) =>
  remember ? { expires: REFRESH_EXPIRES_DAYS } : {};

export const getAuthToken = () => getCookie(ACCESS_KEY) || null;

export const getRefreshToken = () => getCookie(REFRESH_KEY) || null;

export const getStoredUser = () => getLocalStorage(USER_KEY);

export const isAuthenticated = () => Boolean(getAuthToken());

const subscribeAuth = (callback) => {
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

export const useIsAuthenticated = () =>
  useSyncExternalStore(subscribeAuth, isAuthenticated, () => false);

export const setAuthTokens = ({ access, refresh }, remember = true) => {
  const options = getCookieOptions(remember);

  if (remember) {
    setCookie(REMEMBER_KEY, "1", options);
  } else {
    removeCookie(REMEMBER_KEY);
  }

  if (access) setCookie(ACCESS_KEY, access, options);
  else removeCookie(ACCESS_KEY);

  if (refresh) setCookie(REFRESH_KEY, refresh, options);
  else removeCookie(REFRESH_KEY);

  notifyAuthChange();
};

export const updateAuthTokens = ({ access, refresh }) => {
  const remember = getCookie(REMEMBER_KEY) === "1";
  const options = getCookieOptions(remember);

  if (remember) {
    setCookie(REMEMBER_KEY, "1", options);
  }

  if (access) setCookie(ACCESS_KEY, access, options);
  if (refresh) setCookie(REFRESH_KEY, refresh, options);

  notifyAuthChange();
};

export const setStoredUser = (user) => {
  if (!user) {
    removeLocalStorage(USER_KEY);
  } else {
    setLocalStorage(USER_KEY, user);
  }

  notifyAuthChange();
};

export const clearAuthSession = () => {
  removeCookie(ACCESS_KEY);
  removeCookie(REFRESH_KEY);
  removeCookie(REMEMBER_KEY);
  removeLocalStorage(USER_KEY);

  notifyAuthChange();
};

// Backwards-compatible aliases (keeps mock Login/Header working until wired)
export const setAuthToken = (token, remember = true) =>
  setAuthTokens({ access: token }, remember);

export const clearAuthToken = clearAuthSession;