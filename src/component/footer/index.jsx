import { useTranslation } from "react-i18next";
import logoLight from "../../assets/brand/logo-light.svg";
import PathConstants from "../../routes/pathConstants";
import {
  ColumnList,
  ColumnsGroup,
  ColumnTitle,
  ContactLink,
  ContactText,
  Copyright,
  FooterBottom,
  FooterColumn,
  FooterLink,
  FooterTop,
  FooterWrapper,
  LegalLink,
  LegalNav,
  LegalSeparator,
  LogoImage,
  LogoLink,
  LtrText,
} from "./styles";

const PHONE_NUMBER = "+963 31 000 0000";
const PHONE_HREF = "tel:+963310000000";
const CONTACT_EMAIL = "info@aldandashi.org";

const PORTAL_LINKS = [
  { key: "nav.services", path: PathConstants.SERVICES },
  { key: "nav.myRequests", path: PathConstants.SERVICE_REQUEST },
  { key: "nav.register", path: PathConstants.REGISTER },
];

const FOUNDATION_LINKS = [
  { key: "nav.about", path: PathConstants.ABOUT },
  { key: "footer.programs", path: PathConstants.PROGRAMS },
  { key: "footer.news", path: PathConstants.NEWS },
];

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <FooterWrapper>
      <div className="container">
        <FooterTop>
          <LogoLink to={PathConstants.HOME}>
            <LogoImage src={logoLight} alt={t("nav.brandAlt")} />
          </LogoLink>

          <ColumnsGroup>
            <FooterColumn as="nav" aria-label={t("footer.portal")}>
              <ColumnTitle>{t("footer.portal")}</ColumnTitle>
              <ColumnList>
                {PORTAL_LINKS.map((link) => (
                  <li key={link.path}>
                    <FooterLink to={link.path}>{t(link.key)}</FooterLink>
                  </li>
                ))}
              </ColumnList>
            </FooterColumn>

            <FooterColumn as="nav" aria-label={t("footer.foundation")}>
              <ColumnTitle>{t("footer.foundation")}</ColumnTitle>
              <ColumnList>
                {FOUNDATION_LINKS.map((link) => (
                  <li key={link.path}>
                    <FooterLink to={link.path}>{t(link.key)}</FooterLink>
                  </li>
                ))}
              </ColumnList>
            </FooterColumn>

            <FooterColumn>
              <ColumnTitle>{t("footer.contact")}</ColumnTitle>
              <ColumnList>
                <li>
                  <ContactLink href={`mailto:${CONTACT_EMAIL}`}>
                    <LtrText>{CONTACT_EMAIL}</LtrText>
                  </ContactLink>
                </li>
                <li>
                  <ContactLink href={PHONE_HREF}>
                    <LtrText>{PHONE_NUMBER}</LtrText>
                  </ContactLink>
                </li>
                <li>
                  <ContactText>{t("footer.location")}</ContactText>
                </li>
              </ColumnList>
            </FooterColumn>
          </ColumnsGroup>
        </FooterTop>

        <FooterBottom>
          <Copyright>{t("footer.copyright", { year: currentYear })}</Copyright>

          <LegalNav aria-label={t("footer.legalNav")}>
            <LegalLink to={PathConstants.PRIVACY_POLICY}>
              {t("footer.privacyPolicy")}
            </LegalLink>
            <LegalSeparator aria-hidden="true">·</LegalSeparator>
            <LegalLink to={PathConstants.TERMS}>{t("footer.terms")}</LegalLink>
          </LegalNav>
        </FooterBottom>
      </div>
    </FooterWrapper>
  );
};

export default Footer;