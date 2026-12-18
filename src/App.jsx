import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import routes from "./routes";

const App = () => {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  return (
    <>
      <Suspense
        fallback={
          <div className="container page-section">{t("common.loading")}</div>
        }
      >
        <Routes>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
        </Routes>
      </Suspense>

      <ToastContainer
        position={isArabic ? "top-left" : "top-right"}
        rtl={isArabic}
        autoClose={3000}
      />
    </>
  );
};

export default App;