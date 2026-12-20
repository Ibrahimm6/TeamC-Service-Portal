import { ChipWrapper } from "./styles";

const FilterChip = ({
  label,
  count,
  selected = false,
  showCount = true,
  disabled = false,
  onClick,
  ...props
}) => {
  const hasCount = showCount && count !== undefined && count !== null;

  return (
    <ChipWrapper
      type="button"
      $selected={selected}
      aria-pressed={selected}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      <span className="label">{label}</span>
      {hasCount && <span className="count">{count}</span>}
    </ChipWrapper>
  );
};

export default FilterChip;
