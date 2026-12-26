import { useMemo } from "react";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import mailIcon from "../../assets/icons/UI/mail.svg";
import AppTemplate from "../../component/app-template";
import { AuthCard, AuthForm, StepIndicator } from "../../component/auth";
import CustomBtn from "../../component/common/custom-btn";
import FormInput from "../../component/common/form-input";
import Icon from "../../component/common/icon";
import { errorToaster, successToaster } from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { getForgotPasswordSchema } from "../../validations/auth";

const ForgotPasswordPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const validationSchema = useMemo(() => getForgotPasswordSchema(t), [t]);

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        // TODO: integrate forgot password endpoint later (use warningToaster on 429 resend_cooldown)
        await new Promise((resolve) => setTimeout(resolve, 600));

        successToaster(t("auth.forgotPassword.successMessage"), {
          id: "forgot-password-success",
        });
        navigate(PathConstants.RESET_PASSWORD, {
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

  return (
    <AppTemplate
      pageTitle="auth.forgotPassword.pageTitle"
      pageDescription="auth.forgotPassword.pageDescription"
      navbar={false}
      footer={false}
    >
      <AuthCard
        topContent={<StepIndicator current={1} total={2} />}
        title={t("auth.forgotPassword.title")}
        description={t("auth.forgotPassword.description")}
        footerText={t("auth.forgotPassword.footerText")}
        footerLinkText={t("auth.forgotPassword.footerLink")}
        footerLinkTo={PathConstants.LOGIN}
      >
        <AuthForm onSubmit={formik.handleSubmit} noValidate>
          <FormInput
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            icon={mailIcon}
            label={t("auth.fields.email")}
            placeholder={t("auth.placeholders.email")}
            helperText={t("auth.forgotPassword.emailHint")}
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && formik.errors.email}
            disabled={formik.isSubmitting}
          />

          <CustomBtn
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={formik.isSubmitting}
          >
            <span>{t("auth.forgotPassword.submit")}</span>
            <span className="arrow" aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </span>
          </CustomBtn>
        </AuthForm>
      </AuthCard>
    </AppTemplate>
  );
};

export default ForgotPasswordPage;
