import { NAV_ITEMS } from "@/navigation.js";
import NavItem from "@/components/ui/NavItem.jsx";
import MicButton from "@/components/ui/MicButton.jsx";

export default function Sidebar() {
  return (
    <nav
      aria-label="Principal"
      className="sticky top-6 m-6 hidden h-[calc(100dvh-3rem)] w-[6.125rem] shrink-0 flex-col items-center gap-2 rounded-full border border-white/85 bg-white/55 py-4 shadow-glass backdrop-blur-xl wide:flex desktop:top-8 desktop:m-8 desktop:h-[calc(100dvh-4rem)]"
    >
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.id} {...item} />
      ))}
      <MicButton className="mt-auto" />
    </nav>
  );
}
