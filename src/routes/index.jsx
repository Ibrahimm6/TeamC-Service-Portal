import React from "react";
import PathConstants from "./pathConstants";

const HomePage = React.lazy(() => import("../pages/home"));
const LoginPage = React.lazy(() => import("../pages/login"));
const RegisterPage = React.lazy(() => import("../pages/register"));

const routes = [
  { path: PathConstants.HOME, element: <HomePage /> },
  { path: PathConstants.LOGIN, element: <LoginPage /> },
  { path: PathConstants.REGISTER, element: <RegisterPage /> },
];

export default routes;