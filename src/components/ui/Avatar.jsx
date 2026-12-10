import Tooltip from "@/components/ui/Tooltip.jsx";

export default function Avatar({ initial, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="group relative flex size-12 shrink-0 items-center justify-center rounded-full bg-surface text-body-strong font-semibold text-ink"
    >
      {/* shortcut hardcoded initial until there is a signed-in user */}
      <span aria-hidden="true">{initial}</span>
      <Tooltip>{label}</Tooltip>
    </button>
  );
}
