import Cookies from "js-cookie";

const getDefaultOptions = () => ({
  path: "/",
  sameSite: "lax",
  secure: window.location.protocol === "https:",
});

export const getCookie = (key) => Cookies.get(key);

export const setCookie = (key, value, options = {}) => {
  Cookies.set(key, value, { ...getDefaultOptions(), ...options });
};

export const removeCookie = (key) => {
  Cookies.remove(key, { path: "/" });
};
