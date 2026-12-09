import { NavLink } from "react-router";

export default function NavItem({ label, to, Icon }) {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `flex h-15 w-[5.125rem] flex-col items-center justify-center gap-1 rounded-full text-label font-semibold ${
          isActive ? "bg-raised text-accent" : "text-muted"
        }`
      }
    >
      <Icon size={24} aria-hidden="true" />
      {label}
    </NavLink>
  );
}
