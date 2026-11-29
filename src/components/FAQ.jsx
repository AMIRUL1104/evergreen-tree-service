import { ChevronDown } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { container, sectionPad } from "@/lib/ui";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function FAQ() {
  return (
    <section className={`${sectionPad} bg-white`}>
      <div className={`${container} max-w-3xl`}>
        <SectionTitle eyebrow="FAQ" title="Frequently Asked Questions" />
        <div className="mt-10 space-y-3">
          {siteConfig.faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 70}>
              <details className="group rounded-xl border-2 border-slate-300 bg-alabaster transition-all duration-200 hover:border-pine/60 open:border-pine open:bg-white open:shadow-md">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-bold text-pine [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-harvest-dark transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="animate-fade-in px-5 pb-5 text-slate-700">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
