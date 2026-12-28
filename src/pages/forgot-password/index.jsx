import { useMemo, useState } from "react";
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
import { getApiErrorMessage, mapApiFieldErrors } from "../../helpers/apiErrors";
import {
  errorToaster,
  successToaster,
  warningToaster,
} from "../../helpers/toaster";
import PathConstants from "../../routes/pathConstants";
import { forgotPassword } from "../../services/auth/auth.service";
import { getForgotPasswordSchema } from "../../validations/auth";

const ForgotPasswordPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [alert, setAlert] = useState(null);

  const validationSchema = useMemo(() => getForgotPasswordSchema(t), [t]);

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema,
    onSubmit: async (values, { setSubmitting, setErrors }) => {
      setAlert(null);

      try {
        const email = values.email.trim();
        const response = await forgotPassword({ email });

        if (response.status === 200) {
          successToaster(
            response.data?.message || t("auth.forgotPassword.successMessage"),
            { id: "forgot-password-success" },
          );
          navigate(PathConstants.RESET_PASSWORD, {
            state: { email },
          });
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

        if (response.status === 429) {
          warningToaster(
            getApiErrorMessage(response, t("auth.errors.generic")),
            { id: "forgot-password-cooldown" },
          );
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
      pageTitle="auth.forgotPassword.pageTitle"
      pageDescription="auth.forgotPassword.pageDescription"
      navbar={false}
      footer={false}
    >
      <AuthCard
        topContent={<StepIndicator current={1} total={2} />}
        title={t("auth.forgotPassword.title")}
        description={t("auth.forgotPassword.description")}
        alertMessage={alert}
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
