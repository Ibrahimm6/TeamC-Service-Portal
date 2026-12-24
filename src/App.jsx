import { Route, Routes } from "react-router-dom";
import { AuthLayout } from "./component/auth";
import AppToast from "./component/common/app-toast";
import Layout from "./component/layout";
import routes, { authRoutes } from "./routes";

const App = () => {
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

      <AppToast />
    </>
  );
};

export default App;