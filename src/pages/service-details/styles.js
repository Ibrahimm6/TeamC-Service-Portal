import styled from "styled-components";

export const DetailsSection = styled.section`
  flex: 1;
  background-color: var(--page-bg);
  padding-block: 3rem 5rem;

  .details-layout {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 23.5rem;
    gap: 3rem;
    align-items: start;
  }
`;

export const NotFoundSection = styled.section`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding-block: 5rem;
  background-color: var(--page-bg);

  .not-found-box {
    max-width: 30rem;
    width: 100%;
    padding: 3rem 2rem;
    text-align: center;
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);

    h1 {
      font-family: var(--font-heading);
      font-size: var(--font-size-h2);
      font-weight: var(--font-weight-bold);
      color: var(--dark-color);
      margin-block-end: 0.75rem;
    }

    p {
      font-family: var(--font-body);
      font-size: var(--font-size);
      color: var(--muted-color);
      margin-block-end: 1.75rem;
    }

    .arrow {
      display: inline-flex;
      align-items: center;
      font-size: 1rem;

      [dir="rtl"] & {
        transform: scaleX(-1);
      }
    }
  }
`;
