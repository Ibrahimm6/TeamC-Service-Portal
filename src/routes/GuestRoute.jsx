import { Navigate, useLocation } from "react-router-dom";
import { useIsAuthenticated } from "../helpers/authStorage";
import PathConstants from "./pathConstants";

const GuestRoute = ({ children }) => {
  const location = useLocation();
  const authed = useIsAuthenticated();

  if (authed) {
    const from = location.state?.from;
    const redirectTo = from
      ? `${from.pathname}${from.search || ""}${from.hash || ""}`
      : PathConstants.HOME;

    return <Navigate to={redirectTo} replace />;
  }

  return children;
};

export default GuestRoute;
