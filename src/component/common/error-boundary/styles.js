import styled from "styled-components";

export const FallbackWrapper = styled.main`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100dvh;
  width: 100%;
  padding-block: 3rem;
  padding-inline: 1.5rem;
  background-color: var(--page-bg);

  .fallback-card {
    max-width: 56rem;
  }
`;
