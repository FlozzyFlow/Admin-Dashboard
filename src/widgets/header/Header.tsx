export function Header() {
  return (
    <header className="h-14 border-b border-zinc-800 px-6 flex items-center justify-between">
      <span className="text-sm text-zinc-400">Admin Dashboard</span>
      <div className="flex items-center gap-3">
        <span className="text-sm">Admin</span>
        <div className="w-8 h-8 bg-zinc-700 rounded-full" />
      </div>
    </header>
  );
}
