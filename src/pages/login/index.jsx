import { useMemo, useState } from "react";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useNavigate } from "react-router-dom";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import lockIcon from "../../assets/icons/UI/lock.svg";
import mailIcon from "../../assets/icons/UI/mail.svg";
import AppTemplate from "../../component/app-template";
import { AuthCard, AuthTabs } from "../../component/auth";
import CustomBtn from "../../component/common/custom-btn";
import FormInput from "../../component/common/form-input";
import Icon from "../../component/common/icon";
import Toggle from "../../component/common/toggle";
import { setAuthToken } from "../../helpers/authStorage";
import { errorToaster, successToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { getLoginSchema } from "../../validations/auth";
import { LoginForm } from "./styles";

const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  // Kept for persistent inline errors (401 invalid credentials, 403 unverified/deactivated)
  const [alert, setAlert] = useState(null);

  const validationSchema = useMemo(() => getLoginSchema(t), [t]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setAlert(null);

      try {
        // TODO: integrate auth login endpoint later (setAlert on 401/403 inline errors)
        await new Promise((resolve) => setTimeout(resolve, 600));

        const from = location.state?.from;
        const redirectTo = from
          ? `${from.pathname}${from.search || ""}${from.hash || ""}`
          : PathConstants.HOME;

        setAuthToken("mock-token", values.rememberMe);
        successToaster(t("auth.login.successMessage"), {
          id: "login-success",
        });
        navigate(redirectTo, { replace: true });
      } catch {
        errorToaster(t("auth.errors.generic"), {
          id: "auth-generic-error",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <AppTemplate
      pageTitle="auth.login.pageTitle"
      pageDescription="auth.login.pageDescription"
      navbar={false}
      footer={false}
    >
      <AuthCard
        topContent={<AuthTabs active="login" />}
        title={t("auth.login.title")}
        description={t("auth.login.description")}
        alertMessage={alert ? t(alert.key) : null}
        footerText={t("auth.login.footerText")}
        footerLinkText={t("auth.login.footerLink")}
        footerLinkTo={PathConstants.REGISTER}
      >
        <LoginForm onSubmit={formik.handleSubmit} noValidate>
          <FormInput
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            icon={mailIcon}
            label={t("auth.fields.email")}
            placeholder={t("auth.placeholders.email")}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && formik.errors.email}
            disabled={formik.isSubmitting}
          />

          <FormInput
            name="password"
            type="password"
            dir="ltr"
            autoComplete="current-password"
            icon={lockIcon}
            label={t("auth.fields.password")}
            placeholder={t("auth.placeholders.password")}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && formik.errors.password}
            disabled={formik.isSubmitting}
          />

          <div className="options-row">
            <label htmlFor="rememberMe" className="remember-label">
              <Toggle
                id="rememberMe"
                checked={formik.values.rememberMe}
                onChange={(checked) =>
                  formik.setFieldValue("rememberMe", checked)
                }
                disabled={formik.isSubmitting}
              />
              <span>{t("auth.login.rememberMe")}</span>
            </label>

            <Link to={PathConstants.FORGOT_PASSWORD} className="inline-link">
              {t("auth.login.forgotPassword")}
            </Link>
          </div>

          <CustomBtn
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={formik.isSubmitting}
          >
            <span>{t("auth.login.submit")}</span>
            <span className="arrow" aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </span>
          </CustomBtn>
        </LoginForm>
      </AuthCard>
    </AppTemplate>
  );
};

export default LoginPage;
