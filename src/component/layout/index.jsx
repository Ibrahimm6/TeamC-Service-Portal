import { Suspense } from "react";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../../helpers/scroll-to-top";
import MainLoader from "../main-loader";

const Layout = () => {
  return (
    <Suspense fallback={<MainLoader fullScreen />}>
      <ScrollToTop />
      <Outlet />
    </Suspense>
  );
};

export default Layout;
