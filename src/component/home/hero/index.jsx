import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import motifFan from "../../../assets/brand/motif-fan.svg";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import searchIcon from "../../../assets/icons/UI/search.svg";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import {
  ButtonArrow,
  Eyebrow,
  Headline,
  HeadlineAccent,
  HeroContent,
  HeroSection,
  LtrValue,
  MotifImage,
  PopularLabel,
  PopularList,
  PopularTag,
  PopularWrapper,
  SearchForm,
  SearchIcon,
  SearchInput,
  SrOnlyLabel,
  StatItem,
  StatLabel,
  StatsList,
  StatValue,
  Subtitle,
} from "./styles";

const POPULAR_TAGS = [
  { id: "scholarship", labelKey: "home.hero.popularTags.scholarship" },
  { id: "certificate", labelKey: "home.hero.popularTags.certificate" },
  { id: "recommendation", labelKey: "home.hero.popularTags.recommendation" },
  { id: "hall-booking", labelKey: "home.hero.popularTags.hallBooking" },
];

const HERO_STATS = [
  {
    id: "online-services",
    valueKey: "home.hero.stats.onlineServicesValue",
    labelKey: "home.hero.stats.onlineServicesLabel",
    ltr: true,
  },
  {
    id: "response-time",
    valueKey: "home.hero.stats.responseTimeValue",
    labelKey: "home.hero.stats.responseTimeLabel",
    ltr: false,
  },
  {
    id: "live-tracking",
    valueKey: "home.hero.stats.liveTrackingValue",
    labelKey: "home.hero.stats.liveTrackingLabel",
    ltr: true,
  },
];

const Hero = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = query.trim();

    if (trimmed) {
      navigate(
        `${PathConstants.SERVICES}?search=${encodeURIComponent(trimmed)}`,
      );
      return;
    }

    navigate(PathConstants.SERVICES);
  };

  return (
    <HeroSection>
      <MotifImage src={motifFan} alt="" aria-hidden="true" />

      <HeroContent className="container">
        <Eyebrow>{t("home.hero.eyebrow")}</Eyebrow>

        <Headline>
          {t("home.hero.titleLine1")}
          <HeadlineAccent>{t("home.hero.titleLine2")}</HeadlineAccent>
        </Headline>

        <Subtitle>{t("home.hero.subtitle")}</Subtitle>

        <SearchForm role="search" onSubmit={handleSubmit}>
          <SrOnlyLabel htmlFor="hero-service-search">
            {t("home.hero.searchLabel")}
          </SrOnlyLabel>

          <SearchIcon aria-hidden="true">
            <Icon src={searchIcon} />
          </SearchIcon>

          <SearchInput
            id="hero-service-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("home.hero.searchPlaceholder")}
          />

          <CustomBtn type="submit" variant="primary">
            <span>{t("home.hero.browseButton")}</span>
            <ButtonArrow aria-hidden="true">
              <Icon src={arrowRightIcon} />
            </ButtonArrow>
          </CustomBtn>
        </SearchForm>

        <PopularWrapper>
          <PopularLabel>{t("home.hero.popularLabel")}</PopularLabel>

          <PopularList>
            {POPULAR_TAGS.map((tag) => {
              const label = t(tag.labelKey);
              return (
                <li key={tag.id}>
                  <PopularTag
                    to={`${PathConstants.SERVICES}?search=${encodeURIComponent(label)}`}
                  >
                    {label}
                  </PopularTag>
                </li>
              );
            })}
          </PopularList>
        </PopularWrapper>

        <StatsList>
          {HERO_STATS.map((stat) => (
            <StatItem key={stat.id}>
              <StatValue>
                {stat.ltr ? (
                  <LtrValue>{t(stat.valueKey)}</LtrValue>
                ) : (
                  t(stat.valueKey)
                )}
              </StatValue>
              <StatLabel>{t(stat.labelKey)}</StatLabel>
            </StatItem>
          ))}
        </StatsList>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
