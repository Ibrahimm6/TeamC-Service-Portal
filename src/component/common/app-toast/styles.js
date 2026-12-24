import { ToastContainer } from "react-toastify";
import styled from "styled-components";

export const StyledToastContainer = styled(ToastContainer)`
  &&.Toastify__toast-container {
    width: min(24rem, calc(100vw - 2rem));
    padding: 0;
  }

  &&.Toastify__toast-container--top-left,
  &&.Toastify__toast-container--top-right {
    top: 7.75rem;
  }

  &&.Toastify__toast-container--top-left {
    left: 1.5rem;
  }

  &&.Toastify__toast-container--top-right {
    right: 1.5rem;
  }

  .Toastify__toast {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    min-height: unset;
    margin-block-end: 0.75rem;
    padding-block: 0.9rem 1rem;
    padding-inline: 1rem;
    border-radius: var(--radius-md);
    border: 1px solid var(--border-color);
    background-color: var(--surface);
    color: var(--dark-color);
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    line-height: 1.5;
    box-shadow: 0 12px 28px color-mix(in srgb, var(--ink-950) 10%, transparent);
    cursor: pointer;
    overflow: hidden;
  }

  .Toastify__toast--success {
    background-color: var(--success-bg);
    border-color: color-mix(in srgb, var(--success) 30%, transparent);
    color: var(--success);

    .toast-progress {
      background-color: var(--success);
    }
  }

  .Toastify__toast--error {
    background-color: var(--danger-bg);
    border-color: color-mix(in srgb, var(--danger) 30%, transparent);
    color: var(--danger);

    .toast-progress {
      background-color: var(--danger);
    }
  }

  .Toastify__toast--warning {
    background-color: var(--warning-bg);
    border-color: color-mix(in srgb, var(--warning) 30%, transparent);
    color: var(--warning);

    .toast-progress {
      background-color: var(--warning);
    }
  }

  .Toastify__toast--info {
    background-color: var(--info-bg);
    border-color: color-mix(in srgb, var(--info) 30%, transparent);
    color: var(--info);

    .toast-progress {
      background-color: var(--info);
    }
  }

  .Toastify__toast-icon {
    width: auto;
    margin-inline-end: 0;
    flex-shrink: 0;
    color: currentColor;
  }

  .Toastify__toast-body {
    flex: 1;
    min-width: 0;
    margin: 0;
    padding: 0;
    text-align: start;
  }

  .toast-close-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 1.625rem;
    height: 1.625rem;
    flex-shrink: 0;
    margin-inline-start: auto;
    padding: 0;
    border: 0;
    border-radius: 50%;
    background-color: transparent;
    color: currentColor;
    opacity: 0.65;
    transition:
      opacity 0.2s ease,
      background-color 0.2s ease;

    &:hover {
      opacity: 1;
      background-color: color-mix(in srgb, currentColor 12%, transparent);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: var(--focus-ring);
      opacity: 1;
    }
  }

  .Toastify__progress-bar--wrp {
    height: 3px;
    background-color: color-mix(in srgb, currentColor 12%, transparent);
  }

  .toast-progress {
    height: 3px;
    background-color: var(--main-color);
  }

  @media (prefers-reduced-motion: reduce) {
    .Toastify__toast,
    .toast-close-btn {
      transition: none;
    }
  }
`;
