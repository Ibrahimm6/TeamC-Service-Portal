import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import ellipseGlow from "../../assets/brand/Ellipse.svg";
import motifFan from "../../assets/brand/motif-fan.svg";
import arrowRightIcon from "../../assets/icons/UI/arrow-right.svg";
import searchIcon from "../../assets/icons/UI/search.svg";
import AppTemplate from "../../component/app-template";
import CustomBtn from "../../component/common/custom-btn";
import Icon from "../../component/common/icon";
import PathConstants from "../../routes/pathConstants";
import {
  ActionsRow,
  ButtonArrow,
  CodeDisplay,
  Content,
  Description,
  GlowImage,
  MotifImage,
  NotFoundSection,
  SearchForm,
  SearchIcon,
  SearchInput,
  SecondaryBtn,
  SrOnlyLabel,
  StatusBadge,
  StatusDot,
  Title,
} from "./styles";

const NotFoundPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");

  const homePath = PathConstants.HOME ?? "/";
  const servicesPath = PathConstants.SERVICES ?? "/services";

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }
    navigate(homePath, { replace: true });
  };

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmed = query.trim();

    if (trimmed) {
      navigate(`${servicesPath}?search=${encodeURIComponent(trimmed)}`);
      return;
    }

    navigate(servicesPath);
  };

  return (
    <AppTemplate
      pageTitle="notFound.pageTitle"
      pageDescription="notFound.pageDescription"
      navbar={false}
      footer={false}
    >
      <NotFoundSection aria-labelledby="not-found-title">
        <MotifImage src={motifFan} alt="" aria-hidden="true" />
        <GlowImage src={ellipseGlow} alt="" aria-hidden="true" />

        <Content className="container">
          <StatusBadge>
            <StatusDot aria-hidden="true" />
            <span>{t("notFound.badge")}</span>
          </StatusBadge>

          <CodeDisplay dir="ltr" aria-hidden="true">
            404
          </CodeDisplay>

          <Title id="not-found-title">{t("notFound.title")}</Title>
          <Description>{t("notFound.description")}</Description>

          <SearchForm role="search" onSubmit={handleSearch}>
            <SrOnlyLabel htmlFor="not-found-search">
              {t("notFound.searchLabel")}
            </SrOnlyLabel>

            <SearchIcon aria-hidden="true">
              <Icon src={searchIcon} />
            </SearchIcon>

            <SearchInput
              id="not-found-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("notFound.searchPlaceholder")}
            />

            <CustomBtn type="submit" variant="primary">
              <span>{t("notFound.searchButton")}</span>
              <ButtonArrow aria-hidden="true">
                <Icon src={arrowRightIcon} />
              </ButtonArrow>
            </CustomBtn>
          </SearchForm>

          <ActionsRow>
            <CustomBtn to={homePath} variant="primary" size="large">
              <span>{t("notFound.backHome")}</span>
              <ButtonArrow aria-hidden="true">
                <Icon src={arrowRightIcon} />
              </ButtonArrow>
            </CustomBtn>

            <SecondaryBtn type="button" onClick={handleGoBack}>
              {t("notFound.goBack")}
            </SecondaryBtn>
          </ActionsRow>
        </Content>
      </NotFoundSection>
    </AppTemplate>
  );
};

export default NotFoundPage;
