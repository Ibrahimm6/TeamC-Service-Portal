import styled, { keyframes } from "styled-components";

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const pulseDot = keyframes`
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.45;
    transform: scale(0.85);
  }
`;

export const NotFoundSection = styled.main`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100svh;
  overflow: hidden;
  background-color: var(--secondary-color);
  padding-block: 4rem;
`;

export const MotifImage = styled.img`
  position: absolute;
  bottom: -9rem;
  inset-inline-start: 50%;
  width: 90rem;
  max-width: none;
  height: auto;
  transform: translateX(-50%);
  opacity: 0.18;
  pointer-events: none;
  user-select: none;

  [dir="rtl"] & {
    transform: translateX(50%);
  }
`;

export const GlowImage = styled.img`
  position: absolute;
  bottom: -11rem;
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

export const Content = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 44rem;
  animation: ${fadeUp} 0.55s ease-out both;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding-block: 0.375rem;
  padding-inline: 0.9375rem;
  border-radius: var(--radius-pill);
  background-color: color-mix(in srgb, var(--gold-400) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--gold-400) 30%, transparent);
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  color: var(--gold-300);
  letter-spacing: 0.02em;
`;

export const StatusDot = styled.span`
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--gold-400);
  box-shadow: 0 0 0 4px color-mix(in srgb, var(--gold-400) 20%, transparent);
  animation: ${pulseDot} 2.2s ease-in-out infinite;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const CodeDisplay = styled.p`
  margin-block-start: 0.75rem;
  font-family: var(--font-heading);
  font-size: clamp(5.5rem, 17vw, 10rem);
  font-weight: var(--font-weight-extrabold);
  line-height: 0.95;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
  background: linear-gradient(
    180deg,
    var(--gold-300) 0%,
    var(--gold-400) 48%,
    color-mix(in srgb, var(--gold-500) 22%, transparent) 100%
  );
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  user-select: none;
`;

export const Title = styled.h1`
  margin-block-start: 0.75rem;
  font-family: var(--font-heading);
  font-size: var(--font-size-h1);
  font-weight: var(--font-weight-extrabold);
  color: var(--ink-0);
  line-height: 1.25;
`;

export const Description = styled.p`
  max-width: 34rem;
  margin-block-start: 0.75rem;
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  color: var(--ink-300);
  line-height: 1.7;
`;

export const SearchForm = styled.form`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  max-width: 38rem;
  margin-block-start: 1.75rem;
  padding-block: 0.375rem;
  padding-inline-start: 1.25rem;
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

  @media (max-width: 480px) {
    gap: 0.5rem;
    padding-inline-start: 1rem;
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

export const ActionsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.875rem;
  margin-block-start: 1.75rem;
`;

export const SecondaryBtn = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3rem;
  padding-block: 0.625rem;
  padding-inline: 1.5rem;
  border-radius: var(--radius-pill);
  background-color: color-mix(in srgb, var(--ink-0) 6%, transparent);
  border: 1px solid color-mix(in srgb, var(--ink-0) 18%, transparent);
  font-family: var(--font-heading);
  font-size: var(--font-size);
  font-weight: var(--font-weight-semibold);
  color: var(--ink-0);
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;

  &:hover {
    background-color: color-mix(in srgb, var(--main-color) 16%, transparent);
    border-color: var(--gold-400);
    color: var(--gold-300);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-border);
    outline-offset: 2px;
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
