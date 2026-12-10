import { MicrophoneIcon } from "@phosphor-icons/react";

export default function MicButton({ className = "" }) {
  return (
    <button
      type="button"
      aria-label="Hablar con Keira"
      className={`flex size-12 items-center justify-center rounded-full bg-accent text-white ${className}`}
    >
      <MicrophoneIcon size={20} aria-hidden="true" />
    </button>
  );
}
