import { initials } from "@/lib/initials";

const GRADIENTS = [
  "from-pine to-pine-light",
  "from-amber-800 to-harvest-dark",
  "from-emerald-800 to-teal-700",
  "from-slate-700 to-slate-900",
  "from-pine-light to-teal-800",
];

export default function Avatar({ name, size = "md" }) {
  const hash = [...String(name)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br font-bold text-white ring-2 ring-white shadow ${GRADIENTS[hash % GRADIENTS.length]} ${size === "lg" ? "h-14 w-14 text-lg" : "h-11 w-11 text-sm"}`}
    >
      {initials(name)}
    </span>
  );
}
