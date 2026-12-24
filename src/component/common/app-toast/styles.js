import { ToastContainer } from "react-toastify";
import styled from "styled-components";

export const StyledToastContainer = styled(ToastContainer)`
  &&.Toastify__toast-container {
    --toastify-toast-width: min(25rem, calc(100vw - 2rem));
    --toastify-toast-top: ${({ $hasHeader }) =>
      $hasHeader ? "7.75rem" : "1.5rem"};
    --toastify-toast-left: 1.5rem;
    --toastify-toast-right: 1.5rem;
    --toastify-color-progress-success: var(--success);
    --toastify-color-progress-error: var(--danger);
    --toastify-color-progress-warning: var(--warning);
    --toastify-color-progress-info: var(--info);
    --toastify-color-progress-bgo: 0.18;

    width: var(--toastify-toast-width);
    padding: 0;
  }

  .Toastify__toast {
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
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
    text-align: start;
    box-shadow: 0 12px 28px color-mix(in srgb, var(--ink-950) 10%, transparent);
    cursor: pointer;
    overflow: hidden;
  }

  .Toastify__toast--success {
    background-color: var(--success-bg);
    border-color: color-mix(in srgb, var(--success) 30%, transparent);
    color: var(--success);
  }

  .Toastify__toast--error {
    background-color: var(--danger-bg);
    border-color: color-mix(in srgb, var(--danger) 30%, transparent);
    color: var(--danger);
  }

  .Toastify__toast--warning {
    background-color: var(--warning-bg);
    border-color: color-mix(in srgb, var(--warning) 30%, transparent);
    color: var(--warning);
  }

  .Toastify__toast--info {
    background-color: var(--info-bg);
    border-color: color-mix(in srgb, var(--info) 30%, transparent);
    color: var(--info);
  }

  .Toastify__toast-icon {
    width: auto;
    margin-inline-end: 0;
    flex-shrink: 0;
    color: currentColor;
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

  .Toastify__progress-bar--wrp,
  .Toastify__progress-bar {
    height: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    .Toastify__toast,
    .toast-close-btn {
      transition: none;
    }
  }
`;
