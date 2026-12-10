import { NAV_ITEMS } from "@/navigation.js";
import NavItem from "@/components/ui/NavItem.jsx";
import MicButton from "@/components/ui/MicButton.jsx";

export default function Navbar() {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-4 bottom-4 mx-auto flex h-16 w-fit items-center rounded-full border border-raised/85 bg-raised/55 pr-1.75 pl-1.5 -space-x-2 backdrop-blur-xl wide:hidden"
    >
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.id} {...item} />
      ))}
      <MicButton className="ml-4" />
    </nav>
  );
}
