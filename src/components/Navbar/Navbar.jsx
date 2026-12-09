import { NAV_ITEMS } from "@/navigation.js";
import NavItem from "@/components/ui/NavItem.jsx";
import MicButton from "@/components/ui/MicButton.jsx";

export default function Navbar() {
  return (
    <nav
      aria-label="Principal"
      className="fixed inset-x-6 bottom-7 mx-auto flex h-18 max-w-[21.375rem] items-center gap-0.5 rounded-full border border-white/85 bg-white/55 pr-1 pl-1.5 shadow-glass backdrop-blur-xl wide:hidden"
    >
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.id} {...item} />
      ))}
      <MicButton className="ml-auto" />
    </nav>
  );
}
