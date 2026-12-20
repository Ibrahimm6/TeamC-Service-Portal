import styled, { css } from "styled-components";

const sizeStyles = {
  L: css`
    width: 3rem;
    height: 3rem;
    font-size: var(--font-size-lg);
  `,
  M: css`
    width: 2.5rem;
    height: 2.5rem;
    font-size: var(--font-size-body-sm);
  `,
  S: css`
    width: 2rem;
    height: 2rem;
    font-size: var(--font-size-sm);
  `,
};

export const AvatarWrapper = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border-radius: 50%;
  background-color: var(--secondary-color);
  color: var(--gold-400);
  font-family: var(--font-heading);
  font-weight: var(--font-weight-semibold);
  line-height: 1;
  user-select: none;
  unicode-bidi: isolate;

  ${({ $size }) => sizeStyles[$size] || sizeStyles.L}
`;