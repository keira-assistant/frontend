import { EqualsIcon } from "@phosphor-icons/react";
import IconButton from "@/components/ui/IconButton.jsx";

export default function Header({ title }) {
  return (
    <header className="flex items-center justify-between gap-3">
      <h1 className="text-title font-semibold">{title}</h1>
      {/* Desktop open the menu from the sidebar instead */}
      <IconButton
        label="Menú"
        Icon={EqualsIcon}
        weight="bold"
        className="wide:hidden"
      />
    </header>
  );
}
