import styled, { css, keyframes } from "styled-components";
import { devicesBreakpoints } from "../../../constants/breakpoints";

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(0.5rem) scale(0.96);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
`;

const iconVariantStyles = {
  confirm: css`
    background-color: var(--gold-100);
    color: var(--gold-700);
    border-color: var(--gold-200);
  `,
  danger: css`
    background-color: var(--danger-bg);
    color: var(--danger);
    border-color: color-mix(in srgb, var(--danger) 25%, transparent);
  `,
  success: css`
    background-color: var(--success-bg);
    color: var(--success);
    border-color: color-mix(in srgb, var(--success) 25%, transparent);
  `,
};

export const ModalBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 150;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background-color: color-mix(in srgb, var(--ink-950) 55%, transparent);
  backdrop-filter: blur(4px);
  animation: ${fadeIn} 0.2s ease both;

  @media ${devicesBreakpoints.pocket} {
    padding: 1rem;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const ModalDialog = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: ${({ $maxWidth }) => $maxWidth || "29rem"};
  max-height: calc(100dvh - 2rem);
  overflow-y: auto;
  padding-block: 2.25rem 2rem;
  padding-inline: 2rem;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: 0 24px 60px color-mix(in srgb, var(--ink-950) 22%, transparent);
  text-align: center;
  outline: none;
  animation: ${scaleIn} 0.22s cubic-bezier(0.2, 0, 0, 1) both;

  .close-btn {
    position: absolute;
    top: 1rem;
    inset-inline-end: 1rem;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.25rem;
    height: 2.25rem;
    padding: 0;
    border: 1px solid transparent;
    border-radius: 50%;
    background-color: transparent;
    color: var(--subtle-color);
    cursor: pointer;
    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      border-color 0.2s ease;

    &:hover:not(:disabled) {
      background-color: var(--ink-100);
      color: var(--dark-color);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      border-color: var(--focus-border);
      box-shadow: var(--focus-ring);
    }

    &:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }
  }

  .modal-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 4rem;
    height: 4rem;
    margin-block-end: 1.25rem;
    border: 1px solid transparent;
    border-radius: 50%;
    flex-shrink: 0;

    ${({ $variant }) =>
      iconVariantStyles[$variant] || iconVariantStyles.confirm}
  }

  .modal-title {
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .modal-description {
    margin-block-start: 0.625rem;
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.65;
  }

  .modal-body {
    width: 100%;
    margin-block-start: 1.25rem;
  }

  .modal-actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    width: 100%;
    margin-block-start: 1.75rem;
  }

  @media ${devicesBreakpoints.thumb} {
    padding-block: 2rem 1.5rem;
    padding-inline: 1.25rem;

    .modal-actions {
      flex-direction: column;

      > a,
      > button {
        width: 100%;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;

    .close-btn {
      transition: none;
    }
  }
`;
