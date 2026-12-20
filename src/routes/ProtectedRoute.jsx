import { Navigate, useLocation } from "react-router-dom";
import { useIsAuthenticated } from "../helpers/authStorage";
import PathConstants from "./pathConstants";

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const authed = useIsAuthenticated();

  if (!authed) {
    return (
      <Navigate to={PathConstants.LOGIN} state={{ from: location }} replace />
    );
  }

  return children;
};

export default ProtectedRoute;
