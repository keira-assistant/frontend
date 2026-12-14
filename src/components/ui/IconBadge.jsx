const TONES = {
  danger: "bg-danger/10 text-danger",
  accent: "bg-accent/10 text-accent",
};

// Tinted circle with an icon that heads a confirmation sheet
export default function IconBadge({ Icon, tone = "accent" }) {
  return (
    <span
      className={`flex size-20 items-center justify-center rounded-full ${TONES[tone]}`}
    >
      <Icon className="size-10" aria-hidden="true" />
    </span>
  );
}
