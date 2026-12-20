import { Link } from "react-router-dom";
import styled, { css, keyframes } from "styled-components";

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`;

const variantStyles = {
  primary: css`
    background-color: var(--main-color);
    color: var(--dark-color);
    border-color: var(--main-color);

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: var(--main-color-hover);
      border-color: var(--main-color-hover);
    }
  `,
  secondary: css`
    background-color: var(--secondary-color);
    color: var(--ink-0);
    border-color: var(--secondary-color);

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: var(--secondary-color-hover);
      border-color: var(--secondary-color-hover);
    }
  `,
  outline: css`
    background-color: transparent;
    color: var(--dark-color);
    border-color: var(--border-strong);

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: var(--surface-sand);
      border-color: var(--main-color);
    }
  `,
  outlineDark: css`
    background-color: transparent;
    color: var(--dark-color);
    border-color: color-mix(in srgb, var(--dark-color) 35%, transparent);

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: color-mix(in srgb, var(--dark-color) 10%, transparent);
      border-color: var(--dark-color);
    }
  `,
  ghost: css`
    background-color: transparent;
    color: var(--dark-color);
    border-color: transparent;
    padding-inline: 0.75rem;

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      color: var(--main-color-hover);
    }
  `,
  success: css`
    background-color: var(--success);
    color: var(--ink-0);
    border-color: var(--success);

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: color-mix(in srgb, var(--success) 88%, var(--ink-950));
      border-color: color-mix(in srgb, var(--success) 88%, var(--ink-950));
    }
  `,
  danger: css`
    background-color: var(--danger);
    color: var(--ink-0);
    border-color: var(--danger);

    &:hover:not(:disabled):not([aria-disabled="true"]) {
      background-color: color-mix(in srgb, var(--danger) 88%, var(--ink-950));
      border-color: color-mix(in srgb, var(--danger) 88%, var(--ink-950));
    }
  `,
};

const sizeStyles = {
  small: css`
    min-height: 2.125rem;
    padding-block: 0.375rem;
    padding-inline: 0.875rem;
    font-size: 0.875rem;
  `,
  medium: css`
    min-height: 2.75rem;
    padding-block: 0.625rem;
    padding-inline: 1.5rem;
    font-size: var(--font-size);
  `,
  large: css`
    min-height: 3.25rem;
    padding-block: 0.75rem;
    padding-inline: 1.75rem;
    font-size: var(--font-size);
  `,
};

const sharedButtonStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  font-family: var(--font-heading);
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.15s ease;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};

  ${({ $size }) => sizeStyles[$size] || sizeStyles.medium}
  ${({ $variant }) => variantStyles[$variant] || variantStyles.primary}

  &:active:not(:disabled):not([aria-disabled="true"]) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid transparent;
    box-shadow: var(--focus-ring);
  }

  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.6;
    cursor: not-allowed;
  }

  .btn-spinner {
    width: 1em;
    height: 1em;
    flex-shrink: 0;
    border: 2px solid currentColor;
    border-inline-end-color: transparent;
    border-radius: 50%;
    animation: ${spin} 0.7s linear infinite;
  }
`;

export const StyledButton = styled.button`
  ${sharedButtonStyles}
`;

export const StyledLink = styled(Link)`
  ${sharedButtonStyles}
`;