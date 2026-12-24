import { SectionInner, SectionWrapper } from "./styles";

const SectionContainer = ({
  as = "section",
  size = "default",
  spacing = "md",
  backdrop = null,
  className,
  innerClassName,
  children,
  ...rest
}) => {
  return (
    <SectionWrapper as={as} $spacing={spacing} className={className} {...rest}>
      {backdrop}
      <SectionInner
        $size={size}
        $hasBackdrop={Boolean(backdrop)}
        className={innerClassName}
      >
        {children}
      </SectionInner>
    </SectionWrapper>
  );
};

export default SectionContainer;
