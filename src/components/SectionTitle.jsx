import Reveal from "@/components/Reveal";

export default function SectionTitle({ eyebrow, title, text, light = false, align = "center" }) {
  const center = align === "center";
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="text-sm font-bold uppercase tracking-widest text-harvest-dark">{eyebrow}</p>}
      <h2 className={`mt-2 text-3xl font-extrabold sm:text-4xl ${light ? "text-white" : "text-pine"}`}>{title}</h2>
      <span className={`mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-harvest to-amber-300 ${center ? "mx-auto" : ""}`} />
      {text && <p className={`mt-4 text-lg ${light ? "text-slate-200" : "text-slate-600"}`}>{text}</p>}
    </Reveal>
  );
}
