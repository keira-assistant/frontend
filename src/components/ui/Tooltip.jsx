export default function Tooltip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-full z-10 ml-1.5 hidden rounded-xs bg-raised px-2.75 py-1.75 text-label leading-none font-medium whitespace-nowrap text-ink wide:group-hover:block wide:group-focus-visible:block"
    >
      {children}
    </span>
  );
}
