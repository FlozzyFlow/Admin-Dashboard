import { Outlet } from "react-router-dom";
import { Sidebar } from "../../widgets/sidebar/Sidebar";
import { Header } from "../../widgets/header/Header";

export function AdminLayout() {
  return (
    <div className="min-h-screen bg-zinc-900 text-zinc-100 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
