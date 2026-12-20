import styled from "styled-components";

export const ChipWrapper = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 2.25rem;
  padding-block: 0.375rem;
  padding-inline: 1rem;
  border: 1px solid
    ${({ $selected }) => ($selected ? "transparent" : "var(--border-color)")};
  border-radius: var(--radius-pill);
  background-color: ${({ $selected }) =>
    $selected ? "var(--secondary-color)" : "var(--surface)"};
  color: ${({ $selected }) =>
    $selected ? "var(--gold-200)" : "var(--ink-700)"};
  font-family: var(--font-heading);
  font-size: var(--font-size-body-sm);
  font-weight: var(--font-weight-semibold);
  line-height: 1.3;
  white-space: nowrap;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    transform 0.15s ease;

  &:hover:not(:disabled) {
    border-color: ${({ $selected }) =>
      $selected ? "transparent" : "var(--border-gold)"};
    background-color: ${({ $selected }) =>
      $selected ? "var(--secondary-color-hover)" : "var(--surface-sand)"};
    color: ${({ $selected }) =>
      $selected ? "var(--gold-100)" : "var(--dark-color)"};
  }

  &:active:not(:disabled) {
    transform: scale(0.98);
  }

  &:focus-visible {
    outline: 2px solid transparent;
    box-shadow: var(--focus-ring);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 1.5rem;
    padding-block: 0.0625rem;
    padding-inline: 0.4375rem;
    border-radius: var(--radius-pill);
    background-color: ${({ $selected }) =>
      $selected ? "var(--main-color)" : "var(--ink-100)"};
    color: ${({ $selected }) =>
      $selected ? "var(--ink-950)" : "var(--muted-color)"};
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    line-height: 1.4;
    font-variant-numeric: tabular-nums;
    unicode-bidi: isolate;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }
`;