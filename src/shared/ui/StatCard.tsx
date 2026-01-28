import clsx from "clsx";

type Props = {
  title: string;
  value: string | number;
  delta: string;
};

export function StatCard({ title, value, delta }: Props) {
  const positive = delta.startsWith("+");

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
      <p className="text-sm text-zinc-400">{title}</p>
      <div className="flex justify-between items-end mt-2">
        <span className="text-2xl font-semibold">{value}</span>
        <span
          className={clsx(
            "text-sm",
            positive ? "text-green-400" : "text-red-400",
          )}
        >
          {delta}
        </span>
      </div>
    </div>
  );
}
