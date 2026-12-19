import { Link } from "react-router-dom";
import styled, { css } from "styled-components";

const variantStyles = {
  primary: css`
    background-color: var(--main-color);
    color: var(--dark-color);
    border-color: var(--main-color);

    &:hover:not(:disabled) {
      background-color: var(--main-color-hover);
      border-color: var(--main-color-hover);
    }
  `,
  secondary: css`
    background-color: var(--secondary-color);
    color: var(--ink-0);
    border-color: var(--secondary-color);

    &:hover:not(:disabled) {
      background-color: var(--secondary-color-hover);
      border-color: var(--secondary-color-hover);
    }
  `,
  outline: css`
    background-color: transparent;
    color: var(--dark-color);
    border-color: var(--border-strong);

    &:hover:not(:disabled) {
      background-color: var(--surface-sand);
      border-color: var(--main-color);
    }
  `,
  outlineDark: css`
    background-color: transparent;
    color: var(--dark-color);
    border-color: color-mix(in srgb, var(--dark-color) 35%, transparent);

    &:hover:not(:disabled) {
      background-color: color-mix(in srgb, var(--dark-color) 10%, transparent);
      border-color: var(--dark-color);
    }
  `,
  ghost: css`
    background-color: transparent;
    color: var(--dark-color);
    border-color: transparent;
    padding-inline: 0.75rem;

    &:hover:not(:disabled) {
      color: var(--main-color-hover);
    }
  `,
};

const sharedButtonStyles = css`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.75rem;
  padding-block: 0.625rem;
  padding-inline: 1.5rem;
  border: 1px solid transparent;
  border-radius: var(--radius-pill);
  font-family: var(--font-heading);
  font-size: var(--font-size);
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};

  ${({ $variant }) => variantStyles[$variant] || variantStyles.primary}

  &:focus-visible {
    outline: 2px solid transparent;
    box-shadow: var(--focus-ring);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

export const StyledButton = styled.button`
  ${sharedButtonStyles}
`;

export const StyledLink = styled(Link)`
  ${sharedButtonStyles}
`;