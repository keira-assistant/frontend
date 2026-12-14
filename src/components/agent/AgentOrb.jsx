import { StarFourIcon } from "@phosphor-icons/react";

// The button takes its position from className, the inner span owns the orb
export default function AgentOrb({ className = "" }) {
  return (
    // Shortcut opens nothing until the agent chat exists
    <button
      type="button"
      aria-label="Hablar con Keira"
      className={`shrink-0 ${className}`}
    >
      <span className="agent-orb size-14 text-white">
        <StarFourIcon weight="fill" className="size-6" aria-hidden="true" />
      </span>
    </button>
  );
}
