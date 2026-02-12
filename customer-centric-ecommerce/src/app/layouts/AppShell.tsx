import { Outlet } from "react-router-dom";
import type { ReactNode } from "react";

export default function AppShell({
  sidebar,
  header,
}: {
  sidebar: ReactNode;
  header: ReactNode;
}) {
  return (
    <div className="flex h-screen">
      <aside className="w-64 border-r">{sidebar}</aside>
      <div className="flex-1 flex flex-col">
        <header className="h-14 border-b px-4 flex items-center">
          {header}
        </header>
        <main className="flex-1 overflow-auto p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
