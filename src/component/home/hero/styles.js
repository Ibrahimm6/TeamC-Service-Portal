import { Link } from "react-router-dom";
import styled from "styled-components";

export const HeroSection = styled.section`
  position: relative;
  overflow: hidden;
  background-color: var(--secondary-color);
  padding-block: 5.5rem 4.5rem;
`;

export const MotifImage = styled.img`
  position: absolute;
  bottom: -7rem;
  inset-inline-start: 50%;
  width: 90rem;
  max-width: none;
  height: auto;
  transform: translateX(-50%);
  opacity: 0.2;
  pointer-events: none;
  user-select: none;

  [dir="rtl"] & {
    transform: translateX(50%);
  }
`;

export const GlowImage = styled.img`
  position: absolute;
  bottom: -10rem;
  inset-inline-start: 50%;
  width: 82rem;
  max-width: none;
  height: auto;
  transform: translateX(-50%);
  pointer-events: none;
  user-select: none;

  [dir="rtl"] & {
    transform: translateX(50%);
  }
`;

export const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

export const Eyebrow = styled.p`
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--gold-400);
  line-height: 1.4;

  [dir="ltr"] & {
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
`;

export const Headline = styled.h1`
  margin-block-start: 1.5rem;
  font-family: var(--font-heading);
  font-size: var(--font-size-display-xl);
  font-weight: var(--font-weight-extrabold);
  color: var(--ink-0);
  line-height: 1.18;
`;

export const HeadlineAccent = styled.span`
  display: block;
  color: var(--gold-400);
`;

export const Subtitle = styled.p`
  max-width: 39rem;
  margin-block-start: 1.5rem;
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: var(--ink-300);
  line-height: 1.75;
`;

export const SearchForm = styled.form`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  max-width: 44rem;
  margin-block-start: 2.5rem;
  padding-block: 0.375rem;
  padding-inline-start: 1.5rem;
  padding-inline-end: 0.375rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-pill);
  transition:
    border-color 0.2s ease,
    box-shadow 0.2s ease;

  &:focus-within {
    border-color: var(--focus-border);
    box-shadow: var(--focus-ring);
  }
`;

export const SrOnlyLabel = styled.label`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`;

export const SearchIcon = styled.span`
  display: inline-flex;
  align-items: center;
  color: var(--ink-400);
  font-size: 1.25rem;
  flex-shrink: 0;
`;

export const SearchInput = styled.input`
  flex: 1;
  min-width: 0;
  border: 0;
  background-color: transparent;
  font-family: var(--font-body);
  font-size: var(--font-size);
  color: var(--dark-color);
  outline: none;

  &::placeholder {
    color: var(--ink-400);
  }
`;

export const ButtonArrow = styled.span`
  display: inline-flex;
  align-items: center;
  font-size: 1rem;

  [dir="rtl"] & {
    transform: scaleX(-1);
  }
`;

export const PopularWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-block-start: 1.5rem;
`;

export const PopularLabel = styled.span`
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--ink-400);
  white-space: nowrap;
`;

export const PopularList = styled.ul`
  display: flex;
  align-items: center;
  gap: 0.625rem;
`;

export const PopularTag = styled(Link)`
  display: inline-flex;
  align-items: center;
  padding-block: 0.4375rem;
  padding-inline: 1rem;
  border-radius: var(--radius-pill);
  background-color: color-mix(in srgb, var(--ink-0) 6%, transparent);
  border: 1px solid color-mix(in srgb, var(--ink-0) 14%, transparent);
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--ink-200);
  white-space: nowrap;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background-color: color-mix(in srgb, var(--main-color) 16%, transparent);
    border-color: var(--gold-400);
    color: var(--ink-0);
  }
`;

export const StatsList = styled.ul`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-block-start: 3.75rem;
`;

export const StatItem = styled.li`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.375rem;
  padding-inline: 3.5rem;

  &:not(:first-child)::before {
    content: "";
    position: absolute;
    inset-inline-start: 0;
    top: 50%;
    transform: translateY(-50%);
    width: 1px;
    height: 2.75rem;
    background-color: color-mix(in srgb, var(--ink-0) 14%, transparent);
  }
`;

export const StatValue = styled.span`
  font-family: var(--font-heading);
  font-size: var(--font-size-kpi);
  font-weight: var(--font-weight-bold);
  color: var(--gold-300);
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

export const LtrValue = styled.span`
  direction: ltr;
  unicode-bidi: isolate;
`;

export const StatLabel = styled.span`
  font-family: var(--font-body);
  font-size: var(--font-size-sm);
  color: var(--ink-300);
  white-space: nowrap;
`;
