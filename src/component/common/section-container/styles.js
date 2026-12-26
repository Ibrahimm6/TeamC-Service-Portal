import styled, { css } from "styled-components";
import { devicesBreakpoints } from "../../../constants/breakpoints";

const spacingStyles = {
  none: css`
    padding-block: 0;
  `,
  sm: css`
    padding-block: 2.5rem;

    @media ${devicesBreakpoints.portable} {
      padding-block: 2rem;
    }

    @media ${devicesBreakpoints.pocket} {
      padding-block: 1.5rem;
    }
  `,
  md: css`
    padding-block: 3rem;

    @media ${devicesBreakpoints.portable} {
      padding-block: 2.25rem;
    }

    @media ${devicesBreakpoints.pocket} {
      padding-block: 1.75rem;
    }
  `,
  lg: css`
    padding-block: 4.5rem;

    @media ${devicesBreakpoints.portable} {
      padding-block: 3.5rem;
    }

    @media ${devicesBreakpoints.pocket} {
      padding-block: 2.5rem;
    }
  `,
  xl: css`
    padding-block: 6.5rem;

    @media ${devicesBreakpoints.portable} {
      padding-block: 4.5rem;
    }

    @media ${devicesBreakpoints.pocket} {
      padding-block: 3rem;
    }
  `,
};

export const SectionWrapper = styled.section`
  position: relative;
  width: 100%;
  ${({ $spacing }) => spacingStyles[$spacing] || spacingStyles.md}
`;

export const SectionInner = styled.div`
  width: min(
    ${({ $size }) => ($size === "narrow" ? "56rem" : "var(--container-max)")},
    calc(100% - 3rem)
  );
  margin-inline: auto;

  ${({ $hasBackdrop }) =>
    $hasBackdrop &&
    css`
      position: relative;
      z-index: 1;
    `}

  @media ${devicesBreakpoints.pocket} {
    width: min(
      ${({ $size }) => ($size === "narrow" ? "56rem" : "var(--container-max)")},
      calc(100% - 2rem)
    );
  }
`;
