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
import { getApiErrorMessage, mapApiFieldErrors } from "../../helpers/apiErrors";
import { errorToaster, successToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { login } from "../../services/auth/auth.service";
import { getLoginSchema } from "../../validations/auth";
import { LoginForm } from "./styles";

const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const [alert, setAlert] = useState(null);

  const validationSchema = useMemo(() => getLoginSchema(t), [t]);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setAlert(null);

      try {
        const response = await login(
          {
            email: values.email.trim(),
            password: values.password,
          },
          values.rememberMe,
        );

        if (response.status === 200) {
          const from = location.state?.from;
          const redirectTo = from
            ? `${from.pathname}${from.search || ""}${from.hash || ""}`
            : PathConstants.HOME;

          successToaster(
            response.data?.message || t("auth.login.successMessage"),
            { id: "login-success" },
          );
          navigate(redirectTo, { replace: true });
          return;
        }

        if (response.isCanceled) return;

        if (response.isNetworkError) {
          errorToaster(t("auth.errors.network"), { id: "auth-network-error" });
          return;
        }

        if (response.status === 400) {
          const { fieldErrors, hasFieldErrors } = mapApiFieldErrors(response);
          if (hasFieldErrors) {
            setErrors(fieldErrors);
            return;
          }
          setAlert(getApiErrorMessage(response, t("auth.errors.generic")));
          return;
        }

        if (response.status === 401 || response.status === 403) {
          setAlert(getApiErrorMessage(response, t("auth.errors.generic")));
          return;
        }

        errorToaster(getApiErrorMessage(response, t("auth.errors.generic")), {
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
        alertMessage={alert}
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
