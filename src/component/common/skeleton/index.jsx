import { SkeletonBlock, SkeletonStack } from "./styles";

const Skeleton = ({
  width = "100%",
  height = "1rem",
  radius = "var(--radius-pill)",
  circle = false,
  count = 1,
  gap = "0.5rem",
  className,
  ...props
}) => {
  if (count > 1) {
    return (
      <SkeletonStack
        $gap={gap}
        className={className}
        aria-hidden="true"
        {...props}
      >
        {Array.from({ length: count }, (_, index) => (
          <SkeletonBlock
            key={index}
            $width={width}
            $height={height}
            $radius={radius}
            $circle={circle}
          />
        ))}
      </SkeletonStack>
    );
  }

  return (
    <SkeletonBlock
      $width={width}
      $height={height}
      $radius={radius}
      $circle={circle}
      className={className}
      aria-hidden="true"
      {...props}
    />
  );
};

export default Skeleton;
