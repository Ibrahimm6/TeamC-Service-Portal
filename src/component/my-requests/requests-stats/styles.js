import styled, { css } from "styled-components";

export const StatsList = styled.ul`
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  width: 100%;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  overflow: hidden;
`;

export const StatItem = styled.li`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.625rem;
  min-width: 0;
  padding-block: 1.5rem 1.625rem;
  padding-inline: 1.75rem;
  background-color: var(--surface);
  text-align: start;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease;

  &:not(:first-child) {
    border-inline-start: 1px solid var(--border-color);
  }

  .stat-header {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    max-width: 100%;
  }

  .stat-label {
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--muted-color);
    line-height: 1.3;
    white-space: nowrap;
  }

  .stat-indicator {
    display: inline-block;
    width: 0.25rem;
    height: 0.75rem;
    flex-shrink: 0;
    border-radius: var(--radius-pill);
    background-color: ${({ $accent }) => $accent || "var(--main-color)"};
  }

  .stat-value {
    font-family: var(--font-heading);
    font-size: var(--font-size-kpi);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  ${({ $highlighted }) =>
    $highlighted &&
    css`
      background-color: var(--secondary-color);

      &:not(:first-child) {
        border-inline-start-color: transparent;
      }

      & + li {
        border-inline-start-color: transparent;
      }

      .stat-label {
        color: var(--ink-300);
      }

      .stat-indicator {
        background-color: var(--gold-400);
      }

      .stat-value {
        color: var(--gold-300);
      }
    `}
`;
