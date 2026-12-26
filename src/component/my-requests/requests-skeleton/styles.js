import styled from "styled-components";

export const SkeletonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  width: 100%;

  .stats-grid {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 0.75rem;
  }

  .table-card {
    background-color: var(--surface);
    border: 1px solid var(--border-color);
    border-radius: var(--radius-lg);
    overflow: hidden;
  }

  .skeleton-row {
    display: grid;
    grid-template-columns:
      minmax(0, 36fr)
      minmax(0, 16fr)
      minmax(0, 25fr)
      minmax(0, 17fr)
      minmax(0, 6fr);
    align-items: center;
    gap: 1.25rem;
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--border-color);

    &:last-child {
      border-bottom: 0;
    }
  }

  .request-cell {
    display: flex;
    align-items: center;
    gap: 0.875rem;
    min-width: 0;
  }

  .request-lines {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
    min-width: 0;
  }

  .action-cell {
    display: flex;
    justify-content: flex-end;
  }
`;
