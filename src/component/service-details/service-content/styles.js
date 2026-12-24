import styled from "styled-components";

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3rem;
  min-width: 0;

  .content-section {
    scroll-margin-top: 12rem;
    text-align: start;
  }

  .section-title {
    display: inline-flex;
    align-items: baseline;
    gap: 0.625rem;
    margin-block-end: 1.25rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .section-number {
    font-size: var(--font-size);
    font-weight: var(--font-weight-bold);
    color: var(--main-color);
    font-variant-numeric: tabular-nums;
    direction: ltr;
    unicode-bidi: isolate;
  }

  .overview-text {
    font-family: var(--font-body);
    font-size: var(--font-size);
    line-height: 1.85;
    color: var(--muted-color);
  }

  .eligibility-list {
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    overflow: hidden;

    li {
      display: flex;
      align-items: flex-start;
      gap: 0.875rem;
      padding-block: 1.125rem;
      padding-inline: 1.5rem;
      font-family: var(--font-body);
      font-size: var(--font-size);
      line-height: 1.6;
      color: var(--text-color);

      &:not(:last-child) {
        border-bottom: 1px solid var(--border-color);
      }
    }

    .check-icon {
      width: 1.25rem;
      height: 1.25rem;
      margin-block-start: 0.15rem;
      color: var(--main-color);
      flex-shrink: 0;
    }
  }

  .documents-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .document-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    padding: 1.5rem;
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    text-align: start;
  }

  .doc-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 2.75rem;
    height: 2.75rem;
    padding-inline: 0.5rem;
    margin-block-end: 0.5rem;
    border-radius: var(--radius-sm);
    background-color: var(--secondary-color);
    color: var(--ink-0);
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    letter-spacing: 0.04em;
    direction: ltr;
    unicode-bidi: isolate;
  }

  .doc-title {
    font-family: var(--font-heading);
    font-size: var(--font-size);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.35;
  }

  .doc-subtitle {
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--subtle-color);
    line-height: 1.5;
  }

  .documents-note {
    margin-block-start: 1rem;
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--subtle-color);
  }

  .timeline-card {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .timeline-step {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 1.5rem;
    text-align: start;

    &:not(:first-child) {
      border-inline-start: 1px solid var(--border-color);
    }
  }

  .step-index {
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    color: var(--main-color);
    font-variant-numeric: tabular-nums;
    direction: ltr;
    unicode-bidi: isolate;
    align-self: flex-start;
  }

  .step-title {
    font-family: var(--font-heading);
    font-size: var(--font-size);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.4;
  }

  .step-duration {
    font-family: var(--font-body);
    font-size: var(--font-size-body-sm);
    color: var(--subtle-color);
  }
`;
