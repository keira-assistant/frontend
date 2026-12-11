import { NavLink } from "react-router";
import Tooltip from "@/components/ui/Tooltip.jsx";

export default function NavItem({ label, to, Icon }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        `group relative flex h-14 min-w-16 flex-col items-center justify-center gap-px rounded-full px-2 text-[0.6875rem] leading-none font-medium wide:text-label phone:min-w-20 phone:px-3 wide:size-10 wide:min-w-0 wide:px-0 wide:pointer-coarse:h-14 wide:pointer-coarse:w-20 ${
          isActive
            ? "bg-raised text-ink"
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
          <Tooltip>{label}</Tooltip>
        </>
      )}
    </NavLink>
  );
}
