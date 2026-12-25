import { createGlobalStyle } from "styled-components";

export const AppToastStyles = createGlobalStyle`
  [data-sonner-toaster].app-toaster {
    --width: min(25rem, calc(100vw - 2rem));
    --normal-bg: var(--surface);
    --normal-border: var(--border-color);
    --normal-text: var(--dark-color);
    font-family: var(--font-heading);
    z-index: 200;
  }

  [data-sonner-toaster].app-toaster[data-y-position="top"] {
    top: ${({ $hasHeader }) => ($hasHeader ? "7.75rem" : "1.5rem")} !important;
  }

  [data-sonner-toaster].app-toaster [data-sonner-toast] {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding-block: 0.9rem;
    padding-inline-start: 1rem;
    padding-inline-end: 2.75rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--border-color);
    background-color: var(--surface);
    color: var(--dark-color);
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    line-height: 1.5;
    text-align: start;
    box-shadow: 0 12px 28px color-mix(in srgb, var(--ink-950) 10%, transparent);
    transition:
      transform 0.3s ease,
      opacity 0.3s ease,
      height 0.3s ease;
  }

  [data-sonner-toaster].app-toaster [data-sonner-toast][data-type="success"] {
    background-color: var(--success-bg);
    border-color: color-mix(in srgb, var(--success) 30%, transparent);
    color: var(--success);
  }

  [data-sonner-toaster].app-toaster [data-sonner-toast][data-type="error"] {
    background-color: var(--danger-bg);
    border-color: color-mix(in srgb, var(--danger) 30%, transparent);
    color: var(--danger);
  }

  [data-sonner-toaster].app-toaster [data-sonner-toast][data-type="warning"] {
    background-color: var(--warning-bg);
    border-color: color-mix(in srgb, var(--warning) 30%, transparent);
    color: var(--warning);
  }

  [data-sonner-toaster].app-toaster [data-sonner-toast][data-type="info"] {
    background-color: var(--info-bg);
    border-color: color-mix(in srgb, var(--info) 30%, transparent);
    color: var(--info);
  }

  [data-sonner-toaster].app-toaster [data-icon] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: auto;
    height: auto;
    margin: 0;
    flex-shrink: 0;
    color: currentColor;
  }

  [data-sonner-toaster].app-toaster [data-content] {
    flex: 1;
    min-width: 0;
    gap: 0.15rem;
  }

  [data-sonner-toaster].app-toaster [data-title] {
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    line-height: 1.5;
    color: currentColor;
  }

  [data-sonner-toaster].app-toaster [data-description] {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-regular);
    line-height: 1.45;
    color: currentColor;
    opacity: 0.85;
  }

  [data-sonner-toaster].app-toaster [data-close-button] {
    position: absolute;
    top: 50%;
    inset-inline-start: auto;
    inset-inline-end: 0.65rem;
    transform: translateY(-50%);
    width: 1.625rem;
    height: 1.625rem;
    border: 0;
    border-radius: 50%;
    background-color: transparent;
    color: currentColor;
    opacity: 0.65;
    cursor: pointer;
    transition:
      opacity 0.2s ease,
      background-color 0.2s ease;

    &:hover {
      opacity: 1;
      background-color: color-mix(in srgb, currentColor 12%, transparent);
      border-color: transparent;
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: var(--focus-ring);
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [data-sonner-toaster].app-toaster [data-sonner-toast],
    [data-sonner-toaster].app-toaster [data-close-button] {
      transition: none;
    }
  }
`;
