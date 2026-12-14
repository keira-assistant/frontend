import { useEffect, useRef } from "react";

// Native dialog gives focus trap, Esc and backdrop for free
// Same side and bottom padding as the page so its content lines up with what's behind
// Wide screens center it as a dialog so it keeps its own padding
// First focus goes to data-autofocus, like Cancel on a destructive confirm
export default function Sheet({ open, onClose, title, icon, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (open) {
      ref.current.showModal();
      ref.current.querySelector("[data-autofocus]")?.focus();
    }
    else ref.current.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-label={title}
      className="mx-0 mt-auto mb-0 w-full max-w-none rounded-t-page bg-surface px-6 pt-3 tablet:px-12 wide:px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-ink backdrop:bg-ink/32 wide:mx-auto wide:mb-auto wide:max-w-md wide:rounded-page"
    >
      <div className="flex flex-col gap-3">
        <div className="mx-auto h-1.25 w-9 rounded-full bg-[#94a3b84d]" aria-hidden="true" />
        {icon && <div className="mx-auto mt-4">{icon}</div>}
        <h2 className={`${icon ? "" : "mt-4 "}text-center text-headline`}>{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
