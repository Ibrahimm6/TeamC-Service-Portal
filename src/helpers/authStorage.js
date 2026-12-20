import { useSyncExternalStore } from "react";
import environment from "../environment";

export const AUTH_CHANGE_EVENT = "auth-change";
const TOKEN_KEY = environment.token;

export const getAuthToken = () => {
  return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
};

export const isAuthenticated = () => {
  return Boolean(getAuthToken());
};

const subscribeAuth = (callback) => {
  window.addEventListener(AUTH_CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(AUTH_CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

export const useIsAuthenticated = () => {
  return useSyncExternalStore(subscribeAuth, isAuthenticated, () => false);
};

export const setAuthToken = (token, remember = true) => {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);

  const storage = remember ? localStorage : sessionStorage;
  storage.setItem(TOKEN_KEY, token);

  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
};

export const clearAuthToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(TOKEN_KEY);

  window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));
};