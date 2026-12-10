import { LightbulbIcon } from "@phosphor-icons/react";

const STATUS = { on: "Encendida", off: "Apagada", offline: "Sin conexión" };

export default function LightKey({ name, status, onToggle }) {
  const on = status === "on";
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={status === "offline"}
      onClick={onToggle}
      className={`flex h-26 w-full flex-col items-center justify-center rounded-key text-label ${
        on ? "bg-raised text-ink shadow-key" : "bg-raised/40 text-muted"
      }`}
    >
      <LightbulbIcon className="mb-4 size-6" aria-hidden="true" />
      <span className="font-semibold">{name}</span>
      <span
        className={`font-medium ${status === "offline" ? "text-warning" : "text-muted"}`}
      >
        {STATUS[status]}
      </span>
    </button>
  );
}
