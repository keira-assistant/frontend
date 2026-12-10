import { NavLink } from "react-router";

export default function NavItem({ label, to, Icon }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        `group relative flex h-14 min-w-16 flex-col items-center justify-center gap-px rounded-full px-2 text-label leading-none font-medium phone:min-w-20 phone:px-3 wide:size-10 wide:min-w-0 wide:px-0 wide:pointer-coarse:h-14 wide:pointer-coarse:w-20 ${
          isActive
            ? "bg-raised text-accent wide:bg-accent/10"
            : "text-muted wide:hover:bg-ink/5"
        }`
      }
    >
      {({ isActive }) => (
        <>
          <Icon
            className="size-6"
            weight={isActive ? "fill" : "regular"}
            aria-hidden="true"
          />
          {/* Desktop show only the icon, mobile and tablet keeps the label */}
          <span className="wide:sr-only wide:pointer-coarse:not-sr-only">
            {label}
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-full z-10 ml-1.5 hidden rounded-xs bg-raised px-2.75 py-1.75 whitespace-nowrap text-ink wide:group-hover:block wide:group-focus-visible:block"
          >
            {label}
          </span>
        </>
      )}
    </NavLink>
  );
}
