import { useState } from "react";
import CountUpModule from "react-countup";
import { useInView } from "react-intersection-observer";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ellipseGlow from "../../../assets/brand/Ellipse.svg";
import motifFan from "../../../assets/brand/motif-fan.svg";
import arrowRightIcon from "../../../assets/icons/UI/arrow-right.svg";
import searchIcon from "../../../assets/icons/UI/search.svg";
import PathConstants from "../../../routes/pathConstants";
import CustomBtn from "../../common/custom-btn";
import Icon from "../../common/icon";
import {
  ButtonArrow,
  Eyebrow,
  GlowImage,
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

const CountUp = CountUpModule?.default ?? CountUpModule;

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

const parseStatValue = (rawValue = "") => {
  const match = String(rawValue).match(/^(\D*)(\d+)(.*)$/);
  if (!match) return null;
  return {
    prefix: match[1],
    end: Number(match[2]),
    suffix: match[3],
  };
};

const Hero = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { ref: statsRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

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

  const renderStatValue = (stat) => {
    const raw = t(stat.valueKey);
    const parsed = parseStatValue(raw);

    if (!parsed) return raw;

    return inView ? (
      <CountUp
        end={parsed.end}
        duration={1.8}
        prefix={parsed.prefix}
        suffix={parsed.suffix}
        preserveValue
      />
    ) : (
      `${parsed.prefix}0${parsed.suffix}`
    );
  };

  return (
    <HeroSection>
      <MotifImage src={motifFan} alt="" aria-hidden="true" />
      <GlowImage src={ellipseGlow} alt="" aria-hidden="true" />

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

        <StatsList ref={statsRef}>
          {HERO_STATS.map((stat) => (
            <StatItem key={stat.id}>
              <StatValue>
                {stat.ltr ? (
                  <LtrValue>{renderStatValue(stat)}</LtrValue>
                ) : (
                  renderStatValue(stat)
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
