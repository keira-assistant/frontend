// One primary per screen, solid danger only to confirm a destructive action
const VARIANTS = {
  primary: "bg-accent text-white active:bg-accent-pressed",
  danger: "bg-danger text-white",
  surface: "bg-surface text-ink",
  "surface-danger": "bg-surface text-danger",
};

// Pill of 52px with a medium label as in Astryx
export default function Button({ variant = "surface", Icon, children, ...props }) {
  return (
    <button
      type="button"
      {...props}
      className={`flex h-13 w-full shrink-0 items-center justify-center gap-2 rounded-full px-6 text-body-strong font-medium ${
        VARIANTS[variant]
      }`}
    >
      {Icon && <Icon className="size-6" aria-hidden="true" />}
      {children}
    </button>
  );
}
