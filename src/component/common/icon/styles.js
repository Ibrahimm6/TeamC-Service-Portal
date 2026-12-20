import styled from "styled-components";

export const IconMask = styled.span`
  display: inline-block;
  width: ${({ $size }) => $size || "1em"};
  height: ${({ $size }) => $size || "1em"};
  flex-shrink: 0;
  background-color: currentColor;
  -webkit-mask-image: var(--icon-url);
  mask-image: var(--icon-url);
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
`;