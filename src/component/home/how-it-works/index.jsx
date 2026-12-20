import { useTranslation } from "react-i18next";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import { useIsAuthenticated } from "../../../helpers/authStorage";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import { HowItWorksSection } from "./styles";

const STEPS = [
  {
    number: "01",
    titleKey: "home.howItWorks.steps.createAccount.title",
    descriptionKey: "home.howItWorks.steps.createAccount.description",
  },
  {
    number: "02",
    titleKey: "home.howItWorks.steps.submitRequest.title",
    descriptionKey: "home.howItWorks.steps.submitRequest.description",
  },
  {
    number: "03",
    titleKey: "home.howItWorks.steps.followDecision.title",
    descriptionKey: "home.howItWorks.steps.followDecision.description",
  },
];

const HowItWorks = () => {
  const { t } = useTranslation();
  const isAuthenticated = useIsAuthenticated();
  const ctaPath = isAuthenticated
    ? PathConstants.SERVICES
    : PathConstants.REGISTER;

  return (
    <HowItWorksSection aria-labelledby="how-it-works-heading">
      <div className="container content">
        <div className="intro">
          <p className="eyebrow">{t("home.howItWorks.eyebrow")}</p>
          <h2 id="how-it-works-heading" className="heading">
            {t("home.howItWorks.title")}
          </h2>
          <p className="description">{t("home.howItWorks.description")}</p>

          <div className="action">
            <CustomBtn to={ctaPath} variant="secondary">
              <span>{t("home.howItWorks.ctaButton")}</span>
              <span className="arrow" aria-hidden="true">
                <Icon src={arrowRightIcon} />
              </span>
            </CustomBtn>
          </div>
        </div>

        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step.number} className="step">
              <span className="step-number" aria-hidden="true">
                {step.number}
              </span>
              <div className="step-body">
                <h3 className="step-title">{t(step.titleKey)}</h3>
                <p className="step-description">{t(step.descriptionKey)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </HowItWorksSection>
  );
};

export default HowItWorks;
