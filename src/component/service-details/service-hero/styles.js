import styled from "styled-components";

export const HeroSection = styled.section`
  position: relative;
  overflow: hidden;
  background-color: var(--secondary-color);
  padding-block: 3rem 3.5rem;
  color: var(--ink-0);

  .motif {
    position: absolute;
    bottom: -5rem;
    inset-inline-end: -3rem;
    width: 48rem;
    max-width: none;
    height: auto;
    opacity: 0.16;
    pointer-events: none;
    user-select: none;
  }

  .hero-inner {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: start;
  }

  .category-label {
    margin-block-start: 0.75rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--gold-300);
  }

  .title-row {
    display: flex;
    align-items: center;
    gap: 1.125rem;
    margin-block-start: 0.5rem;
  }

  .title {
    font-family: var(--font-heading);
    font-size: var(--font-size-display-l);
    font-weight: var(--font-weight-extrabold);
    line-height: 1.2;
    color: var(--ink-0);
  }

  .icon-badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 3.75rem;
    height: 3.75rem;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: var(--main-color);
    color: var(--secondary-color);
  }

  .description {
    max-width: 46rem;
    margin-block-start: 1.25rem;
    font-family: var(--font-body);
    font-size: var(--font-size-lg);
    line-height: 1.75;
    color: var(--ink-300);
  }

  .meta-list {
    display: flex;
    align-items: stretch;
    flex-wrap: wrap;
    gap: 1rem;
    margin-block-start: 2rem;
  }

  .meta-item {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    padding-block: 0.75rem;
    padding-inline: 1.125rem;
    border: 1px solid color-mix(in srgb, var(--gold-400) 35%, transparent);
    border-radius: var(--radius);
    background-color: color-mix(in srgb, var(--ink-0) 4%, transparent);

    .meta-icon {
      width: 1.25rem;
      height: 1.25rem;
      color: var(--gold-400);
      flex-shrink: 0;
    }
  }

  .meta-text {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
    text-align: start;
  }

  .meta-label {
    font-family: var(--font-body);
    font-size: var(--font-size-sm);
    color: var(--ink-400);
    line-height: 1.2;
  }

  .meta-value {
    font-family: var(--font-heading);
    font-size: var(--font-size-body-sm);
    font-weight: var(--font-weight-bold);
    color: var(--ink-0);
    line-height: 1.3;
    white-space: nowrap;
  }
`;