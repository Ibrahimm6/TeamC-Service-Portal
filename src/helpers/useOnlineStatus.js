import { useSyncExternalStore } from "react";

const subscribe = (callback) => {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);

  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
};

const getSnapshot = () =>
  typeof navigator === "undefined" ? true : navigator.onLine;

export const useOnlineStatus = () =>
  useSyncExternalStore(subscribe, getSnapshot, () => true);

export default useOnlineStatus;
