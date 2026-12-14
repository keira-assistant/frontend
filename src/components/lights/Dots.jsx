export default function Dots({ count, active }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-2">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`h-1.5 rounded-full ${i === active ? "w-4 bg-ink" : "w-1.5 bg-muted"}`}
        />
      ))}
    </div>
  );
}
