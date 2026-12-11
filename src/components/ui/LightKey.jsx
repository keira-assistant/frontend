import { WifiSlashIcon } from "@phosphor-icons/react";
import BulbIcon from "@/components/icons/BulbIcon.jsx";

export default function LightKey({ name, status, onToggle, className = "" }) {
  const on = status === "on";
  const offline = status === "offline";
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={offline}
      onClick={onToggle}
      className={`relative isolate flex h-26 flex-col overflow-hidden items-center justify-center rounded-key text-label ${
        on ? "bg-raised text-ink" : "bg-raised/40 text-muted"
      } ${className}`}
    >
      {/* Warm pool of light at the bottom of a lit key */}
      {on && (
        <span className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-radial-[ellipse_at_bottom] from-glow/35 to-transparent to-60%" />
      )}
      <BulbIcon className="mb-1 size-6" />
      <span className="font-semibold">{name}</span>
      {/* Row reserved on every key so icon and name sit at the same height */}
      <span className="mt-1 flex h-4 items-center">
        {offline && (
          <>
            <WifiSlashIcon className="size-4 text-warning" aria-hidden="true" />
            <span className="sr-only">Sin conexión</span>
          </>
        )}
      </span>
    </button>
  );
}
