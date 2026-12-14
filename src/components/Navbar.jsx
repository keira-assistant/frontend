import { NAV_ITEMS } from "@/navigation.js";
import NavItem from "@/components/ui/NavItem.jsx";
import MicButton from "@/components/ui/MicButton.jsx";

export default function Navbar() {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] mx-auto flex h-16 w-fit items-center rounded-full bg-bar pr-1.75 pl-1.5 -space-x-2 wide:hidden"
    >
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.id} {...item} />
      ))}
      <MicButton className="ml-4" />
    </nav>
  );
}
