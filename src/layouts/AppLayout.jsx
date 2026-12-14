import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import Sidebar from "@/components/Sidebar.jsx";
import Navbar from "@/components/Navbar.jsx";
import AgentOrb from "@/components/agent/AgentOrb.jsx";
import { ROOMS } from "@/data/rooms.js";

export default function AppLayout() {
  // Shared so a change on one page shows on the others
  const [rooms, setRooms] = useState(ROOMS);
  // Detail screens have a back button instead of the Navbar
  const sub = useLocation().pathname.split("/").filter(Boolean).length > 1;

  return (
    <div className="min-h-dvh wide:flex">
      <Sidebar />

      {/* Clears the floating Navbar and the safe areas */}
      <main
        className={`flex min-h-svh flex-1 flex-col overflow-x-clip px-6 pt-[calc(1rem+env(safe-area-inset-top))] tablet:px-12 wide:pb-8 desktop:mx-auto desktop:max-w-7xl ${
          sub
            ? "pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
            : "pb-[calc(10rem+env(safe-area-inset-bottom))]"
        }`}
      >
        <Outlet context={{ rooms, setRooms }} />
      </main>

      {!sub && (
        <>
          <Navbar />
          {/* Floats above the Navbar on the content's right edge */}
          <AgentOrb className="fixed right-6 bottom-[calc(5.75rem+env(safe-area-inset-bottom))] z-10 tablet:right-12 wide:hidden" />
        </>
      )}
    </div>
  );
}
