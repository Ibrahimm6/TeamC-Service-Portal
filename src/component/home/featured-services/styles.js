import styled from "styled-components";

export const FeaturedServicesSection = styled.section`
  background-color: var(--surface);
  padding-block: 6.5rem;

  .header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    margin-block-end: 2.5rem;
  }

  .heading-group {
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
    margin-block-start: 0.75rem;
    font-family: var(--font-heading);
    font-size: var(--font-size-display-l);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.2;
  }

  .arrow {
    display: inline-flex;
    align-items: center;
    font-size: 1rem;

    [dir="rtl"] & {
      transform: scaleX(-1);
    }
  }

  .grid {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.55fr);
    align-items: stretch;
    gap: 1.5rem;
  }

  .list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
`;