import styled from "styled-components";

export const ToggleWrapper = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  width: 2.75rem;
  height: 1.5rem;
  padding: 0;
  border: 0;
  border-radius: var(--radius-pill);
  background-color: ${({ $checked }) =>
    $checked ? "var(--main-color)" : "var(--ink-300)"};
  cursor: pointer;
  transition: background-color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    top: 3px;
    inset-inline-start: 3px;
    width: 1.125rem;
    height: 1.125rem;
    border-radius: 50%;
    background-color: ${({ $checked }) =>
      $checked ? "var(--ink-950)" : "var(--ink-0)"};
    transform: translateX(${({ $checked }) => ($checked ? "1.25rem" : "0")});
    transition:
      transform 0.2s cubic-bezier(0.2, 0, 0, 1),
      background-color 0.2s ease;
  }

  [dir="rtl"] &::after {
    transform: translateX(${({ $checked }) => ($checked ? "-1.25rem" : "0")});
  }

  &:active:not(:disabled)::after {
    scale: 0.92;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid transparent;
    box-shadow: var(--focus-ring);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &::after {
      transition: none;
    }
  }
`;