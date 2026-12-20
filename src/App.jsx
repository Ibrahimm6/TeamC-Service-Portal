import { Route, Routes } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AuthLayout } from "./component/auth";
import Layout from "./component/layout";
import routes, { authRoutes } from "./routes";

const App = () => {
  const { i18n } = useTranslation();
  const isArabic = i18n.language?.startsWith("ar");

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          {routes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}

          <Route element={<AuthLayout />}>
            {authRoutes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={route.element}
              />
            ))}
          </Route>
        </Route>
      </Routes>

      <ToastContainer
        position={isArabic ? "top-left" : "top-right"}
        rtl={isArabic}
        autoClose={3000}
      />
    </>
  );
};

export default App;