import { container } from "@/lib/ui";
import ForestSilhouette from "@/components/ForestSilhouette";

export default function PageHeader({ title, text }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-evergreen via-pine to-pine-light text-white">
      <div aria-hidden="true" className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-10 h-80 w-80 animate-float rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.28),transparent_70%)]" />
      <div className={`${container} relative z-10 pb-24 pt-14 sm:pb-28 sm:pt-16`}>
        <h1 className="animate-rise text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <span className="mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-harvest to-amber-300" />
        {text && <p className="mt-4 max-w-2xl animate-fade-up text-lg text-slate-200 [animation-delay:150ms]">{text}</p>}
      </div>
      <ForestSilhouette id="ph" className="pointer-events-none absolute inset-x-0 bottom-0" />
    </section>
  );
}
