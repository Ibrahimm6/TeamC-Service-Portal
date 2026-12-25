import { useMemo } from "react";
import { useFormik } from "formik";
import { Trans, useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import checkIcon from "../../assets/icons/UI/check.svg";
import lockIcon from "../../assets/icons/UI/lock.svg";
import mailIcon from "../../assets/icons/UI/mail.svg";
import phoneIcon from "../../assets/icons/UI/phone.svg";
import userIcon from "../../assets/icons/UI/user.svg";
import AppTemplate from "../../component/app-template";
import { AuthCard, AuthTabs, PasswordStrength } from "../../component/auth";
import CustomBtn from "../../component/common/custom-btn";
import FormInput from "../../component/common/form-input";
import Icon from "../../component/common/icon";
import { errorToaster, successToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { getRegisterSchema } from "../../validations/auth";
import { RegisterForm } from "./styles";

const RegisterPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const validationSchema = useMemo(() => getRegisterSchema(t), [t]);

  const formik = useFormik({
    initialValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      acceptTerms: false,
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        // TODO: integrate auth register endpoint later (map 400/409 errors.fields inline via setErrors)
        await new Promise((resolve) => setTimeout(resolve, 600));

        successToaster(t("auth.register.successMessage"), {
          id: "register-success",
        });
        navigate(PathConstants.VERIFY_EMAIL, {
          state: { email: values.email.trim() },
        });
      } catch {
        errorToaster(t("auth.errors.generic"), {
          id: "auth-generic-error",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  const termsError = formik.touched.acceptTerms && formik.errors.acceptTerms;

  return (
    <AppTemplate
      pageTitle="auth.register.pageTitle"
      pageDescription="auth.register.pageDescription"
      navbar={false}
      footer={false}
    >
      <AuthCard
        maxWidth="40rem"
        topContent={<AuthTabs active="register" />}
        title={t("auth.register.title")}
        description={t("auth.register.description")}
      >
        <RegisterForm onSubmit={formik.handleSubmit} noValidate>
          <FormInput
            name="fullName"
            autoComplete="name"
            icon={userIcon}
            label={t("auth.fields.fullName")}
            placeholder={t("auth.placeholders.fullName")}
            value={formik.values.fullName}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.fullName && formik.errors.fullName}
            disabled={formik.isSubmitting}
          />

          <div className="form-row">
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
              name="phone"
              type="tel"
              dir="ltr"
              autoComplete="tel"
              icon={phoneIcon}
              label={t("auth.fields.phone")}
              placeholder={t("auth.placeholders.phone")}
              value={formik.values.phone}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.phone && formik.errors.phone}
              disabled={formik.isSubmitting}
            />
          </div>

          <div className="field-group">
            <FormInput
              name="password"
              type="password"
              dir="ltr"
              autoComplete="new-password"
              icon={lockIcon}
              label={t("auth.fields.password")}
              placeholder={t("auth.placeholders.password")}
              helperText={t("auth.register.passwordHint")}
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={formik.touched.password && formik.errors.password}
              disabled={formik.isSubmitting}
            />
            <PasswordStrength password={formik.values.password} />
          </div>

          <div className="field-group">
            <label htmlFor="acceptTerms" className="terms-label">
              <span className="checkbox-wrapper">
                <input
                  id="acceptTerms"
                  name="acceptTerms"
                  type="checkbox"
                  className="checkbox-native"
                  checked={formik.values.acceptTerms}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={formik.isSubmitting}
                  aria-invalid={Boolean(termsError) || undefined}
                />
                <span
                  aria-hidden="true"
                  className={`checkbox-box ${
                    formik.values.acceptTerms ? "checked" : ""
                  } ${termsError ? "has-error" : ""}`}
                >
                  {formik.values.acceptTerms && <Icon src={checkIcon} />}
                </span>
              </span>

              <span>
                <Trans
                  i18nKey="auth.register.acceptTerms"
                  components={{
                    terms: (
                      <Link to={PathConstants.TERMS} className="inline-link" />
                    ),
                    privacy: (
                      <Link
                        to={PathConstants.PRIVACY_POLICY}
                        className="inline-link"
                      />
                    ),
                  }}
                />
              </span>
            </label>

            <div className="field-message">
              {termsError && (
                <p className="field-error" role="alert">
                  {termsError}
                </p>
              )}
            </div>
          </div>

          <CustomBtn
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={formik.isSubmitting}
          >
            <span>{t("auth.register.submit")}</span>
            <span className="arrow" aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </span>
          </CustomBtn>
        </RegisterForm>
      </AuthCard>
    </AppTemplate>
  );
};

export default RegisterPage;
