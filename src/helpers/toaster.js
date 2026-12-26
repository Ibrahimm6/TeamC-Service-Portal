import { toast } from "react-toastify";

export const successToaster = (message, options = {}) =>
  toast.success(message, options);

export const errorToaster = (message, options = {}) =>
  toast.error(message, options);

export const warningToaster = (message, options = {}) =>
  toast.warning(message, options);

export const infoToaster = (message, options = {}) =>
  toast.info(message, options);
