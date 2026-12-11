import { WifiSlashIcon } from "@phosphor-icons/react";
import BulbIcon from "@/components/BulbIcon.jsx";

export default function LightKey({ name, status, onToggle, className = "" }) {
  const on = status === "on";
  const offline = status === "offline";
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-disabled={offline}
      onClick={offline ? undefined : onToggle}
      className={`flex aspect-square flex-col items-center justify-center rounded-key text-label ${
        on ? "bg-raised text-ink" : "bg-raised/40 text-muted"
      } ${className}`}
    >
      {offline ? (
        <>
          <WifiSlashIcon className="mb-1 size-6 text-warning" aria-hidden="true" />
          <span className="sr-only">Sin conexión</span>
        </>
      ) : (
        <BulbIcon className="mb-1 size-6" />
      )}
      <span className="font-semibold">{name}</span>
    </button>
  );
}
