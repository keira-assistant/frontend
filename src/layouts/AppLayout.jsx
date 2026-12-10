import { Outlet } from "react-router";
import Sidebar from "@/components/Sidebar/Sidebar.jsx";
import Navbar from "@/components/Navbar/Navbar.jsx";

export default function AppLayout() {
  return (
    <div className="min-h-dvh wide:flex">
      <Sidebar />

      <main className="flex-1 overflow-x-clip px-6 pt-4 pb-32 tablet:px-12 wide:pb-8 desktop:mx-auto desktop:max-w-7xl">
        <Outlet />
      </main>

      <Navbar />
    </div>
  );
}
