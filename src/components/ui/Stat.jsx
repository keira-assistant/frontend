// Loose value with its label, no card
export default function Stat({ value, label }) {
  return (
    <p className="flex flex-col items-center gap-1">
      <span className="text-headline">{value}</span>
      <span className="text-caption text-muted">{label}</span>
    </p>
  );
}
