import { Link } from "react-router";
import { ArrowLeftIcon, EqualsIcon } from "@phosphor-icons/react";
import IconButton from "@/components/ui/IconButton.jsx";

// With back it's a detail screen with a back link and no menu
export default function Header({ title, back, children }) {
  return (
    <header className="relative flex items-center gap-3">
      {back && (
        <Link
          to={back}
          aria-label="Regresar"
          className="flex size-12 shrink-0 items-center justify-center rounded-element bg-surface"
        >
          <ArrowLeftIcon className="size-5" aria-hidden="true" />
        </Link>
      )}
      <h1 className="flex-1 truncate text-headline">{title}</h1>
      {children}
      {/* Desktop opens the menu from the sidebar instead */}
      {!back && (
        <IconButton
          label="Menú"
          Icon={EqualsIcon}
          className="wide:hidden"
        />
      )}
    </header>
  );
}
