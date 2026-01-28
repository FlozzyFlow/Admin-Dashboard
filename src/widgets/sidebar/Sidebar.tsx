import { NavLink } from "react-router-dom";
import clsx from "clsx";

export function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 p-4">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

      <nav className="space-y-1">
        <NavLink
          to="/"
          className={({ isActive }) =>
            clsx(
              "block px-3 py-2 rounded-md",
              isActive ? "bg-zinc-800" : "text-zinc-400 hover:bg-zinc-800",
            )
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            clsx(
              "block px-3 py-2 rounded-md",
              isActive ? "bg-zinc-800" : "text-zinc-400 hover:bg-zinc-800",
            )
          }
        >
          Users
        </NavLink>
      </nav>
    </aside>
  );
}
