export default function IconButton({
  label,
  Icon,
  weight = "regular",
  onClick,
  className = "",
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-12 shrink-0 items-center justify-center rounded-sm bg-surface ${className}`}
    >
      <Icon className="size-6" weight={weight} aria-hidden="true" />
    </button>
  );
}
