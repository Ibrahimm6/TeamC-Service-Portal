export const getLocalStorage = (key) => {
  try {
    const value = localStorage.getItem(key);
    if (value == null) return null;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  } catch {
    return null;
  }
};

export const setLocalStorage = (key, value) => {
  const serialized = typeof value === "string" ? value : JSON.stringify(value);
  localStorage.setItem(key, serialized);
};

export const removeLocalStorage = (key) => {
  localStorage.removeItem(key);
};