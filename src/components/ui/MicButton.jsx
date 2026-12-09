import { Mic } from "lucide-react";

export default function MicButton({ className = "" }) {
  return (
    <button
      type="button"
      aria-label="Hablar con Keira"
      className={`flex size-16 items-center justify-center rounded-full bg-accent text-white shadow-accent ${className}`}
    >
      <Mic size={24} aria-hidden="true" />
    </button>
  );
}
