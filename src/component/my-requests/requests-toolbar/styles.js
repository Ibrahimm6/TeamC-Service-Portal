import styled from "styled-components";

export const ToolbarWrapper = styled.div`
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: 1.5rem;
  padding-inline: 1.5rem;
  border-bottom: 1px solid var(--border-color);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;

  .tabs-group {
    display: flex;
    align-items: stretch;
    gap: 1.5rem;
    min-width: 0;
  }

  .tab-btn {
    position: relative;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding-block: 1.125rem;
    padding-inline: 0.125rem;
    border: 0;
    background-color: transparent;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--subtle-color);
    white-space: nowrap;
    transition: color 0.2s ease;

    &:hover {
      color: var(--dark-color);
    }

    &.active {
      color: var(--dark-color);
      font-weight: var(--font-weight-bold);

      &::after {
        content: "";
        position: absolute;
        bottom: -1px;
        inset-inline: 0;
        height: 0.1875rem;
        border-radius: var(--radius-pill);
        background-color: var(--main-color);
      }

      .tab-count {
        color: var(--muted-color);
      }
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: inset 0 0 0 2px var(--focus-border);
      border-radius: var(--radius-sm);
    }
  }

  .tab-count {
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--ink-400);
    font-variant-numeric: tabular-nums;
    unicode-bidi: isolate;
    transition: color 0.2s ease;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding-block: 0.75rem;
    flex-shrink: 0;
  }

  .search-box {
    position: relative;
    display: inline-flex;
    align-items: center;
    width: 15.5rem;

    input {
      width: 100%;
      height: 2.5rem;
      padding-inline: 1rem 2.5rem;
      border: 1px solid var(--border-color);
      border-radius: var(--radius-pill);
      background-color: var(--page-bg);
      font-family: var(--font-body);
      font-size: var(--font-size-body-sm);
      color: var(--dark-color);
      outline: none;
      transition:
        border-color 0.2s ease,
        background-color 0.2s ease,
        box-shadow 0.2s ease;

      &::placeholder {
        color: var(--ink-400);
      }

      &:focus {
        background-color: var(--surface);
        border-color: var(--focus-border);
        box-shadow: var(--focus-ring);
      }
    }
  }

  .search-icon {
    position: absolute;
    top: 50%;
    inset-inline-end: 0.85rem;
    transform: translateY(-50%);
    color: var(--ink-400);
    pointer-events: none;
  }

  .sort-box {
    position: relative;
    display: inline-flex;
  }

  .sort-trigger {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    height: 2.5rem;
    padding-inline: 1rem 0.85rem;
    border: 1px solid var(--border-color);
    border-radius: var(--radius-pill);
    background-color: var(--surface);
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--dark-color);
    white-space: nowrap;
    transition:
      border-color 0.2s ease,
      background-color 0.2s ease,
      box-shadow 0.2s ease;

    &:hover,
    &[aria-expanded="true"] {
      border-color: var(--border-strong);
      background-color: var(--gold-50);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      border-color: var(--focus-border);
      box-shadow: var(--focus-ring);
    }
  }

  .sort-chevron {
    color: var(--muted-color);
    transition: transform 0.2s ease;

    &.is-open {
      transform: rotate(180deg);
    }
  }

  .sort-menu {
    position: absolute;
    top: calc(100% + 0.375rem);
    inset-inline-end: 0;
    z-index: 20;
    display: flex;
    flex-direction: column;
    gap: 0.125rem;
    min-width: 100%;
    width: max-content;
    padding: 0.375rem;
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-md);
    box-shadow: 0 12px 28px color-mix(in srgb, var(--ink-950) 10%, transparent);
  }

  .sort-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    width: 100%;
    padding: 0.5rem 0.75rem;
    border: 0;
    border-radius: var(--radius-sm);
    background-color: transparent;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--text-color);
    white-space: nowrap;
    text-align: start;
    transition:
      background-color 0.15s ease,
      color 0.15s ease;

    &:hover {
      background-color: var(--page-bg);
      color: var(--dark-color);
    }

    &.active {
      background-color: var(--gold-50);
      color: var(--dark-color);
      font-weight: var(--font-weight-bold);
    }

    &:focus-visible {
      outline: 2px solid transparent;
      box-shadow: inset 0 0 0 2px var(--focus-border);
    }
  }

  .check-icon {
    color: var(--gold-700);
  }
`;
