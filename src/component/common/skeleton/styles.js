import styled, { keyframes } from "styled-components";

const shimmerLtr = keyframes`
  0% { background-position: 100% 0; }
  100% { background-position: 0% 0; }
`;

const shimmerRtl = keyframes`
  0% { background-position: 0% 0; }
  100% { background-position: 100% 0; }
`;

export const SkeletonBlock = styled.span`
  display: block;
  width: ${({ $width }) => $width};
  height: ${({ $height }) => $height};
  flex-shrink: 0;
  border-radius: ${({ $circle, $radius }) => ($circle ? "50%" : $radius)};
  background-color: var(--ink-200);
  background-image: linear-gradient(
    90deg,
    var(--ink-200) 30%,
    var(--gold-50) 50%,
    var(--ink-200) 70%
  );
  background-size: 400% 100%;
  animation: ${shimmerLtr} 1.6s ease-in-out infinite;

  [dir="rtl"] & {
    animation-name: ${shimmerRtl};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const SkeletonStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ $gap }) => $gap};
  width: 100%;
`;
