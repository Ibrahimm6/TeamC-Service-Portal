import React, { Suspense } from "react";
import ErrorBoundary from "../component/common/error-boundary";
import MainLoader from "../component/main-loader";
import GuestRoute from "./GuestRoute";
import PathConstants from "./pathConstants";
import ProtectedRoute from "./ProtectedRoute";

const HomePage = React.lazy(() => import("../pages/home"));
const LoginPage = React.lazy(() => import("../pages/login"));
const RegisterPage = React.lazy(() => import("../pages/register"));
const VerifyEmailPage = React.lazy(() => import("../pages/verify-email"));
const ForgotPasswordPage = React.lazy(() => import("../pages/forgot-password"));
const ResetPasswordPage = React.lazy(() => import("../pages/reset-password"));
const ServicesPage = React.lazy(() => import("../pages/services"));
const ServiceDetailsPage = React.lazy(() => import("../pages/service-details"));
const ServiceRequestPage = React.lazy(() => import("../pages/service-request"));
const MyRequestsPage = React.lazy(() => import("../pages/my-requests"));
const NotFoundPage = React.lazy(() => import("../pages/not-found"));
const routes = [
  {
    path: PathConstants.HOME,
    element: <HomePage />,
  },
  { path: PathConstants.SERVICES, element: <ServicesPage /> },
  { path: PathConstants.SERVICE_DETAILS, element: <ServiceDetailsPage /> },
  {
    path: PathConstants.SERVICE_REQUEST,
    element: (
      <ProtectedRoute>
        <ServiceRequestPage />
      </ProtectedRoute>
    ),
  },
  {
    path: PathConstants.MY_REQUESTS,
    element: (
      <ProtectedRoute>
        <ErrorBoundary>
          <Suspense fallback={<MainLoader fullScreen />}>
            <MyRequestsPage />
          </Suspense>
        </ErrorBoundary>
      </ProtectedRoute>
    ),
  },
  { path: "*", element: <NotFoundPage /> },
];

export const authRoutes = [
  {
    path: PathConstants.LOGIN,
    element: (
      <GuestRoute>
        <LoginPage />
      </GuestRoute>
    ),
  },
  {
    path: PathConstants.REGISTER,
    element: (
      <GuestRoute>
        <RegisterPage />
      </GuestRoute>
    ),
  },
  {
    path: PathConstants.VERIFY_EMAIL,
    element: <VerifyEmailPage />,
  },
  {
    path: PathConstants.FORGOT_PASSWORD,
    element: (
      <GuestRoute>
        <ForgotPasswordPage />
      </GuestRoute>
    ),
  },
  {
    path: PathConstants.RESET_PASSWORD,
    element: (
      <GuestRoute>
        <ResetPasswordPage />
      </GuestRoute>
    ),
  },
];

export default routes;
