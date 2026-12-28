const NON_FIELD_KEYS = new Set(["non_field_errors", "detail"]);

const extractFirstMessage = (value) => {
  if (Array.isArray(value)) {
    return (
      value.find((item) => typeof item === "string" && item.trim()) || null
    );
  }
  if (typeof value === "string" && value.trim()) {
    return value;
  }
  return null;
};

export const getApiErrorMessage = (response, fallback = "") =>
  response?.data?.message || fallback;

export const getApiErrorCode = (response) =>
  response?.data?.errors?.code || null;

export const getApiCooldownSeconds = (response, fallback = 60) => {
  const raw = Number(response?.data?.errors?.details?.cooldown_seconds);
  if (Number.isFinite(raw) && raw > 0) {
    return Math.ceil(raw);
  }
  return fallback;
};

export const mapApiFieldErrors = (response, fieldMap = {}) => {
  const rawFields = response?.data?.errors?.fields;
  const fieldErrors = {};

  if (!rawFields || typeof rawFields !== "object") {
    return { fieldErrors, hasFieldErrors: false };
  }

  Object.entries(rawFields).forEach(([backendKey, value]) => {
    const hasCustomMapping = Object.prototype.hasOwnProperty.call(
      fieldMap,
      backendKey,
    );

    if (!hasCustomMapping && NON_FIELD_KEYS.has(backendKey)) return;

    const formKey = hasCustomMapping ? fieldMap[backendKey] : backendKey;
    if (!formKey) return;

    const message = extractFirstMessage(value);
    if (message && !fieldErrors[formKey]) {
      fieldErrors[formKey] = message;
    }
  });

  return {
    fieldErrors,
    hasFieldErrors: Object.keys(fieldErrors).length > 0,
  };
};
