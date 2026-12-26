import styled from "styled-components";
import SectionContainer from "../../component/common/section-container";

export const MyRequestsSection = styled(SectionContainer)`
  flex: 1;
  background-color: var(--page-bg);

  .requests-content {
    display: flex;
    flex-direction: column;
    gap: 1.75rem;
  }

  .page-header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1.5rem;
  }

  .heading-group {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.375rem;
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

  .page-title {
    font-family: var(--font-heading);
    font-size: var(--font-size-display-l);
    font-weight: var(--font-weight-extrabold);
    color: var(--dark-color);
    line-height: 1.15;
  }
`;
