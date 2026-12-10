import { NAV_ITEMS } from "@/navigation.js";
import NavItem from "@/components/ui/NavItem.jsx";
import MicButton from "@/components/ui/MicButton.jsx";
import Avatar from "@/components/ui/Avatar.jsx";

export default function Sidebar() {
  return (
    <nav
      aria-label="Principal"
      className="sticky top-4 m-4 hidden h-[calc(100dvh-2rem)] w-16 shrink-0 pointer-coarse:w-22 flex-col items-center gap-1 rounded-full bg-raised py-2 wide:flex"
    >
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.id} {...item} />
      ))}
      <MicButton className="mt-auto" />
      <Avatar initial="M" label="Menú" />
    </nav>
  );
}
