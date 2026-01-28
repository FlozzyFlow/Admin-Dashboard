import { useParams, Link } from "react-router-dom";
import { users } from "../../mock/users";

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>();
  const user = users.find((u) => u.id === id);

  if (!user) {
    return <p>User not found</p>;
  }

  return (
    <div>
      <Link to="/users" className="text-sm text-zinc-400 underline">
        ← Back
      </Link>

      <h1 className="text-2xl font-bold mt-4 mb-6">{user.name}</h1>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 max-w-lg space-y-4">
        <Info label="Email" value={user.email} />
        <Info label="Role" value={user.role} />
        <Info label="Status" value={user.status} />
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-sm text-zinc-400">{label}</p>
      <p className="text-lg capitalize">{value}</p>
    </div>
  );
}
