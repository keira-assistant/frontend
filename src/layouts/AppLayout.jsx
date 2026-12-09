import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div className="min-h-dvh wide:flex">
      {/* Sidebar goes here (tablet landscape and desktop) */}

      <main className="flex-1 px-6 pt-4 pb-32 tablet:px-12 wide:pb-8 desktop:mx-auto desktop:max-w-7xl">
        <Outlet />
      </main>

      {/* Navbar goes here (mobile and tablet) */}
    </div>
  );
}
