import { Suspense } from "react";
import { Outlet, useLocation } from "react-router-dom";
import ScrollToTop from "../../helpers/scroll-to-top";
import ErrorBoundary from "../common/error-boundary";
import MainLoader from "../main-loader";

const Layout = () => {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollToTop />
      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={<MainLoader fullScreen />}>
          <Outlet />
        </Suspense>
      </ErrorBoundary>
    </>
  );
};

export default Layout;
