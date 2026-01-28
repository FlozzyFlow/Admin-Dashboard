import { useMemo, useState } from "react";
import { users as mockUsers } from "../../mock/users";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";

const PAGE_SIZE = 5;

export function UsersPage() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<"all" | "admin" | "student">("all");
  const [page, setPage] = useState(1);
  const navigate = useNavigate();

  const filteredUsers = useMemo(() => {
    return mockUsers
      .filter((user) => user.name.toLowerCase().includes(query.toLowerCase()))
      .filter((user) => (role === "all" ? true : user.role === role));
  }, [query, role]);

  const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);

  const paginatedUsers = filteredUsers.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Users</h1>

      {/* Filters */}
      <div className="flex gap-4 mb-4">
        <input
          type="text"
          placeholder="Search users..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(1);
          }}
          className="w-full max-w-xs bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2 text-sm"
        />

        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value as any);
            setPage(1);
          }}
          className="bg-zinc-900 border border-zinc-800 rounded-md px-3 py-2 text-sm"
        >
          <option value="all">All roles</option>
          <option value="admin">Admin</option>
          <option value="student">Student</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border border-zinc-800 rounded-lg overflow-hidden">
          <thead className="bg-zinc-900">
            <tr className="text-left text-sm text-zinc-400">
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {paginatedUsers.map((user) => (
              <tr
                onClick={() => navigate(`/users/${user.id}`)}
                key={user.id}
                className="border-t border-zinc-800 hover:bg-zinc-900"
              >
                <td className="p-3">{user.name}</td>
                <td className="p-3 text-zinc-400">{user.email}</td>
                <td className="p-3 capitalize">{user.role}</td>
                <td
                  className={clsx(
                    "p-3 capitalize",
                    user.status === "active"
                      ? "text-green-400"
                      : "text-red-400",
                  )}
                >
                  {user.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-end gap-2 mt-4">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-3 py-1 text-sm bg-zinc-800 rounded disabled:opacity-50"
        >
          Prev
        </button>

        <span className="text-sm text-zinc-400">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 text-sm bg-zinc-800 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
