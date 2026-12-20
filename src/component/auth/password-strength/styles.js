import styled from "styled-components";

export const PasswordStrengthWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 1.25rem;
  margin-block-end: 0.35rem;
  visibility: ${({ $visible }) => ($visible ? "visible" : "hidden")};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
  transition: opacity 0.2s ease;

  .label {
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    color: ${({ $color }) => $color};
    white-space: nowrap;
    min-width: 3rem;
  }

  .bars {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.375rem;
    flex: 1;
  }

  .bar {
    height: 0.25rem;
    border-radius: var(--radius-pill);
    background-color: var(--ink-200);
    transition: background-color 0.2s ease;

    &.filled {
      background-color: ${({ $color }) => $color};
    }
  }
`;