import styled from "styled-components";

export const TableCard = styled.section`
  width: 100%;
  background-color: var(--surface);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);

  .requests-table {
    width: 100%;
    table-layout: fixed;
    border-collapse: separate;
    border-spacing: 0;
  }

  .col-request {
    width: 36%;
  }
  .col-submitted {
    width: 16%;
  }
  .col-update {
    width: 25%;
  }
  .col-status {
    width: 17%;
  }
  .col-action {
    width: 6%;
  }

  th {
    padding: 0.75rem 1rem;
    background-color: var(--page-bg);
    border-bottom: 1px solid var(--border-color);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--subtle-color);
    text-align: start;
    white-space: nowrap;

    &:first-child {
      padding-inline-start: 1.5rem;
    }
    &:last-child {
      padding-inline-end: 1.5rem;
    }
  }

  tbody tr {
    cursor: pointer;

    &:last-child td {
      border-bottom: 0;
    }

    &:hover {
      td {
        background-color: var(--page-bg);
      }

      .action-circle {
        background-color: var(--gold-100);
        color: var(--dark-color);
      }

      .title-link {
        color: var(--secondary-color);
      }
    }

    &.is-highlighted {
      td {
        background-color: var(--surface-sand);
      }

      td:first-child {
        border-inline-start-color: var(--main-color);
      }

      .action-circle {
        background-color: var(--secondary-color);
        color: var(--ink-0);
      }

      &:hover {
        td {
          background-color: var(--gold-100);
        }

        .action-circle {
          background-color: var(--secondary-color-hover);
          color: var(--ink-0);
        }
      }
    }
  }

  td {
    padding: 1.125rem 1rem;
    background-color: var(--surface);
    border-bottom: 1px solid var(--border-color);
    vertical-align: middle;
    text-align: start;
    transition: background-color 0.15s ease;

    &:first-child {
      padding-inline-start: calc(1.5rem - 3px);
      border-inline-start: 3px solid transparent;
    }

    &:last-child {
      padding-inline-end: 1.5rem;
      text-align: end;
    }
  }

  .request-cell {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    min-width: 0;
  }

  .service-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.75rem;
    height: 2.75rem;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: var(--gold-100);
    color: var(--secondary-color);
  }

  .request-info {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
    min-width: 0;
  }

  .title-link {
    font-family: var(--font-heading);
    font-size: var(--font-size);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.35;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    border-radius: 0.25rem;

    &:focus-visible {
      outline: 2px solid var(--focus-border);
      outline-offset: 2px;
    }
  }

  .request-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-size: var(--font-size-sm);
    line-height: 1.3;
  }

  .request-code {
    color: var(--subtle-color);
    font-variant-numeric: tabular-nums;
    direction: ltr;
    unicode-bidi: isolate;
  }

  .reply-flag {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    font-family: var(--font-heading);
    font-weight: var(--font-weight-bold);
    color: var(--info);
    white-space: nowrap;
  }

  .cell-text {
    font-size: var(--font-size-body-sm);
    color: var(--muted-color);
    line-height: 1.5;

    &.nowrap {
      white-space: nowrap;
    }
  }

  .action-circle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 2.125rem;
    height: 2.125rem;
    border-radius: 50%;
    background-color: var(--ink-100);
    color: var(--subtle-color);
    transition:
      background-color 0.15s ease,
      color 0.15s ease;

    [dir="rtl"] & .chevron-icon {
      transform: scaleX(-1);
    }
  }

  .no-results {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 4rem 2rem;
    text-align: center;
  }

  .no-results-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.5rem;
    height: 3.5rem;
    margin-block-end: 0.5rem;
    border-radius: 50%;
    background-color: var(--gold-100);
    color: var(--gold-700);
  }

  .no-results-title {
    font-family: var(--font-heading);
    font-size: var(--font-size-h3);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
  }

  .no-results-description {
    margin-block-end: 0.75rem;
    font-size: var(--font-size-body-sm);
    color: var(--muted-color);
  }

  .table-footer {
    padding: 1rem 1.5rem;
    border-top: 1px solid var(--border-color);
    border-radius: 0 0 var(--radius-lg) var(--radius-lg);
  }
`;
