import styled from "styled-components";

export const ActionBarWrapper = styled.div`
  /* position: sticky; */
  bottom: 0;
  z-index: 80;
  background-color: var(--surface);
  border-top: 1px solid var(--border-color);
  padding-block: 1rem;
  box-shadow: 0 -6px 20px color-mix(in srgb, var(--ink-950) 4%, transparent);

  .bar-inner {
    width: min(56rem, calc(100% - 3rem));
    margin-inline: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1.5rem;
  }

  .summary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--subtle-color);
    font-variant-numeric: tabular-nums;

    .info-icon {
      width: 1rem;
      height: 1rem;
      color: var(--ink-400);
      flex-shrink: 0;
    }
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .arrow {
    display: inline-flex;
    align-items: center;
    font-size: 1rem;

    [dir="rtl"] & {
      transform: scaleX(-1);
    }
  }
`;
