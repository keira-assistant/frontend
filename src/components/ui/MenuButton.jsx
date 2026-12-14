import { useEffect, useRef, useState } from "react";

// Icon button that drops a menu, closes on outside tap, Esc or a pick
export default function MenuButton({ label, Icon, items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    ref.current.querySelector("[role=menuitem]").focus();
    const outside = (e) => !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current.focus();
  };

  // Arrows move between items as the ARIA menu pattern expects
  const onKeyDown = (e) => {
    if (!open) return;
    const options = [...ref.current.querySelectorAll("[role=menuitem]")];
    const i = options.indexOf(document.activeElement);
    if (e.key === "Escape") close();
    if (e.key === "ArrowDown") options[(i + 1) % options.length].focus();
    if (e.key === "ArrowUp")
      options[(i - 1 + options.length) % options.length].focus();
    if (e.key === "Tab") setOpen(false);
  };

  return (
    // Not positioned so the menu anchors to the Header and lines up with the page edge
    <div ref={ref} onKeyDown={onKeyDown}>
      <button
        ref={trigger}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex size-12 shrink-0 items-center justify-center rounded-element bg-surface"
      >
        <Icon className="size-5" aria-hidden="true" />
      </button>
      {open && (
        // 8px under the header, two 44px rows and py-0.5 leave a 4px gap above the first card
        <div
          role="menu"
          aria-label={label}
          className="absolute top-full right-0 z-20 mt-2 flex min-w-56 flex-col rounded-element bg-raised py-0.5 shadow-float"
        >
          {items.map(({ label: text, Icon: ItemIcon, onSelect }) => (
            <button
              key={text}
              type="button"
              role="menuitem"
              onClick={() => {
                close();
                onSelect();
              }}
              className="flex h-11 items-center gap-3 px-5 text-left text-label"
            >
              <ItemIcon className="size-5" aria-hidden="true" />
              {text}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
