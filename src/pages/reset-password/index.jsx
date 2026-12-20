import { useMemo, useState } from "react";
import { useFormik } from "formik";
import { Trans, useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import lockIcon from "../../assets/icons/UI/lock.svg";
import mailIcon from "../../assets/icons/UI/mail.svg";
import AppTemplate from "../../component/app-template";
import { AuthCard, AuthForm, StepIndicator } from "../../component/auth";
import CustomBtn from "../../component/common/custom-btn";
import FormInput from "../../component/common/form-input";
import OtpInput from "../../component/common/otp-input";
import PathConstants from "../../routes/pathConstants";
import { getResetPasswordSchema } from "../../validations/auth";

const ResetPasswordPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const stateEmail = location.state?.email || "";
  const requireEmail = !stateEmail;

  const [alert, setAlert] = useState(null);

  const validationSchema = useMemo(
    () => getResetPasswordSchema(t, requireEmail),
    [t, requireEmail]
  );

  const formik = useFormik({
    initialValues: {
      email: stateEmail,
      code: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema,
    onSubmit: async (_values, { setSubmitting }) => {
      setAlert(null);

      try {
        // TODO: integrate reset password endpoint later
        await new Promise((resolve) => setTimeout(resolve, 600));

        navigate(PathConstants.LOGIN, {
          replace: true,
          state: {
            alert: {
              type: "success",
              key: "auth.resetPassword.successMessage",
            },
          },
        });
      } catch {
        setAlert({ type: "danger", key: "auth.errors.generic" });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const description = stateEmail ? (
    <Trans
      i18nKey="auth.resetPassword.description"
      values={{ email: stateEmail }}
      components={{ email: <bdi dir="ltr" /> }}
    />
  ) : (
    t("auth.resetPassword.descriptionFallback")
  );

  const codeError = formik.touched.code && formik.errors.code;

  return (
    <AppTemplate
      pageTitle="auth.resetPassword.pageTitle"
      pageDescription="auth.resetPassword.pageDescription"
      navbar={false}
      footer={false}
    >
      <AuthCard
        topContent={<StepIndicator current={2} total={2} />}
        title={t("auth.resetPassword.title")}
        description={description}
        alertMessage={alert ? t(alert.key) : null}
        alertType={alert?.type}
      >
        <AuthForm onSubmit={formik.handleSubmit} noValidate>
          {requireEmail && (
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
          )}

          <div className="field-group">
            <label htmlFor="code" className="field-label">
              {t("auth.fields.otp")}
            </label>
            <OtpInput
              id="code"
              name="code"
              value={formik.values.code}
              onChange={(val) => formik.setFieldValue("code", val)}
              onBlur={() => formik.setFieldTouched("code", true)}
              error={Boolean(codeError)}
              disabled={formik.isSubmitting}
            />
            <div className="field-message">
              {codeError && (
                <p className="field-error" role="alert">
                  {codeError}
                </p>
              )}
            </div>
          </div>

          <FormInput
            name="password"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            icon={lockIcon}
            label={t("auth.fields.newPassword")}
            placeholder={t("auth.placeholders.password")}
            helperText={t("auth.resetPassword.passwordHint")}
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && formik.errors.password}
            disabled={formik.isSubmitting}
          />

          <FormInput
            name="confirmPassword"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            icon={lockIcon}
            label={t("auth.fields.confirmPassword")}
            placeholder={t("auth.placeholders.password")}
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.confirmPassword && formik.errors.confirmPassword
            }
            disabled={formik.isSubmitting}
          />

          <CustomBtn
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={formik.isSubmitting}
          >
            {t("auth.resetPassword.submit")}
          </CustomBtn>
        </AuthForm>
      </AuthCard>
    </AppTemplate>
  );
};

export default ResetPasswordPage;