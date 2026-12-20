import styled, { css, keyframes } from "styled-components";
import logo from "../../assets/brand/logo-mark.svg";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const breathe = keyframes`
  0%, 100% {
    transform: scale(0.98);
    opacity: 0.92;
  }
  50% {
    transform: scale(1.02);
    opacity: 1;
  }
`;

const haloPulse = keyframes`
  0%, 100% {
    transform: scale(0.9);
    opacity: 0.45;
  }
  50% {
    transform: scale(1.08);
    opacity: 0.85;
  }
`;

const shimmerLtr = keyframes`
  0% {
    background-position: 100% 0;
  }
  65%, 100% {
    background-position: 0% 0;
  }
`;

const shimmerRtl = keyframes`
  0% {
    background-position: 0% 0;
  }
  65%, 100% {
    background-position: 100% 0;
  }
`;

const slideLtr = keyframes`
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(300%);
  }
`;

const slideRtl = keyframes`
  0% {
    transform: translateX(100%);
  }
  100% {
    transform: translateX(-300%);
  }
`;

const logoMaskStyles = css`
  -webkit-mask-image: url("${logo}");
  mask-image: url("${logo}");
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
`;

export const LoaderWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  width: 100%;
  min-height: ${({ $fullScreen }) => ($fullScreen ? "100dvh" : "50vh")};
  padding-block: 2.5rem;
  padding-inline: 1.5rem;
  background-color: ${({ $fullScreen, $variant }) => {
    if (!$fullScreen) return "transparent";
    return $variant === "dark" ? "var(--secondary-color)" : "var(--page-bg)";
  }};
  animation: ${fadeIn} 0.25s ease 0.15s both;

  .emblem-stage {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 12rem;
    height: 10rem;
  }

  .ambient-halo {
    position: absolute;
    inset: -1.5rem;
    border-radius: 50%;
    background: radial-gradient(
      circle,
      ${({ $variant }) =>
          $variant === "dark"
            ? "color-mix(in srgb, var(--gold-400) 22%, transparent)"
            : "color-mix(in srgb, var(--main-color) 18%, transparent)"}
        0%,
      transparent 70%
    );
    animation: ${haloPulse} 2.8s ease-in-out infinite;
    pointer-events: none;
  }

  .progress-track {
    position: relative;
    width: 12rem;
    height: 3px;
    border-radius: var(--radius-pill);
    overflow: hidden;
    background-color: ${({ $variant }) =>
      $variant === "dark"
        ? "color-mix(in srgb, var(--gold-200) 18%, transparent)"
        : "color-mix(in srgb, var(--secondary-color) 12%, transparent)"};
  }

  .progress-bar {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    width: 35%;
    border-radius: var(--radius-pill);
    background: linear-gradient(
      90deg,
      transparent,
      ${({ $variant }) =>
        $variant === "dark" ? "var(--gold-400)" : "var(--main-color)"},
      transparent
    );
    animation: ${slideLtr} 1.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;

    [dir="rtl"] & {
      animation-name: ${slideRtl};
    }
  }

  .loader-text {
    margin: 0;
    font-family: var(--font-heading);
    font-size: var(--font-size);
    font-weight: var(--font-weight-semibold);
    letter-spacing: 0.06em;
    color: ${({ $variant }) =>
      $variant === "dark"
        ? "color-mix(in srgb, var(--gold-200) 80%, transparent)"
        : "var(--muted-color)"};

    [dir="rtl"] & {
      letter-spacing: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    .ambient-halo {
      animation: none;
      opacity: 0.6;
    }

    .progress-bar {
      animation: none;
      inset-inline-start: 32.5%;
    }
  }
`;

export const LogoMark = styled.span`
  position: relative;
  display: inline-block;
  width: 10rem;
  aspect-ratio: 320 / 272;
  animation: ${breathe} 2.8s ease-in-out infinite;

  .logo-img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  ${({ $variant }) =>
    $variant === "dark" &&
    css`
      &::before {
        content: "";
        position: absolute;
        inset: 0;
        background-color: var(--gold-400);
        ${logoMaskStyles}
      }
    `}

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
      110deg,
      transparent 30%,
      ${({ $variant }) =>
          $variant === "dark"
            ? "color-mix(in srgb, var(--gold-100) 85%, transparent)"
            : "color-mix(in srgb, var(--surface) 78%, transparent)"}
        50%,
      transparent 70%
    );
    background-size: 300% 100%;
    background-repeat: no-repeat;
    animation: ${shimmerLtr} 2.2s ease-in-out infinite;
    ${logoMaskStyles}

    [dir="rtl"] & {
      animation-name: ${shimmerRtl};
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    &::after {
      display: none;
    }
  }
`;
