import i18n from "../assets/locals";
import { errorToaster } from "../helpers/toaster";

export const handleError = (response, { silentError = false } = {}) => {
  if (silentError) return;

  const status = response?.status;
  const payload = response?.data;
  const errorCode = payload?.errors?.code;
  const message = payload?.message || i18n.t("auth.errors.generic");

  errorToaster(message, {
    toastId: `api-error-${errorCode || status || "network"}`,
  });
};
