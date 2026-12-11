import { Outlet } from "react-router";
import Sidebar from "@/components/Sidebar.jsx";
import Navbar from "@/components/Navbar.jsx";

export default function AppLayout() {
  return (
    <div className="min-h-dvh wide:flex">
      <Sidebar />

      <main className="flex min-h-svh flex-1 flex-col overflow-x-clip px-6 pt-[calc(1rem+env(safe-area-inset-top))] pb-[calc(8rem+env(safe-area-inset-bottom))] tablet:px-12 wide:pb-8 desktop:mx-auto desktop:max-w-7xl">
        <Outlet />
      </main>

      <Navbar />
    </div>
  );
}
