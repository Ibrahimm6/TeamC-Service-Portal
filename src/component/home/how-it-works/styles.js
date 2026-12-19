import styled from "styled-components";

export const HowItWorksSection = styled.section`
  background-color: var(--page-bg);
  padding-block: 6.5rem;

  .content {
    display: grid;
    grid-template-columns: minmax(0, 26rem) minmax(0, 1fr);
    align-items: start;
    gap: 6rem;
  }

  .intro {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: start;
  }

  .eyebrow {
    font-family: var(--font-heading);
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-bold);
    color: var(--gold-700);
    line-height: 1.2;

    [dir="ltr"] & {
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
  }

  .heading {
    margin-block-start: 1rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-display-l);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.2;
  }

  .description {
    margin-block-start: 1.25rem;
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.75;
  }

  .action {
    margin-block-start: 2rem;
  }

  .arrow {
    display: inline-flex;
    align-items: center;
    font-size: 1rem;

    [dir="rtl"] & {
      transform: scaleX(-1);
    }
  }

  .steps {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .step {
    display: flex;
    align-items: flex-start;
    gap: 1.75rem;
    padding-block: 2.25rem;
    border-bottom: 1px solid var(--border-color);

    &:first-child {
      padding-block-start: 0;
    }

    &:last-child {
      padding-block-end: 0;
      border-bottom: 0;
    }
  }

  .step-number {
    flex-shrink: 0;
    min-width: 3.25rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-kpi);
    font-weight: var(--font-weight-bold);
    color: var(--main-color);
    line-height: 1;
    font-variant-numeric: tabular-nums;
    direction: ltr;
    unicode-bidi: isolate;
  }

  .step-body {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    text-align: start;
  }

  .step-title {
    font-family: var(--font-heading);
    font-size: var(--font-size-h2);
    font-weight: var(--font-weight-bold);
    color: var(--dark-color);
    line-height: 1.3;
  }

  .step-description {
    font-family: var(--font-body);
    font-size: var(--font-size);
    color: var(--muted-color);
    line-height: 1.7;
  }
`;