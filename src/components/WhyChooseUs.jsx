import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";
import { cardHover, container, sectionPad } from "@/lib/ui";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function WhyChooseUs() {
  const { why } = siteConfig;
  return (
    <section className={`relative overflow-hidden ${sectionPad} bg-gradient-to-br from-white via-alabaster to-white`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.10),transparent_70%)]" />
      <div className={`${container} relative grid items-center gap-12 lg:grid-cols-2`}>
        <div>
          <SectionTitle align="left" eyebrow={`Why choose ${siteConfig.shortName}`} title={why.heading} text={why.text} />
          <div className="mt-8 grid grid-cols-2 gap-3">
            {why.stats.map((st, i) => (
              <Reveal key={st.label} delay={i * 80}>
                <div className="rounded-xl border-2 border-pine/15 bg-white p-4 transition-colors hover:border-harvest active:border-harvest">
                  <p className="bg-gradient-to-r from-pine to-harvest-dark bg-clip-text text-3xl font-extrabold text-transparent">{st.value}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-600">{st.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {why.image && (
            <Reveal>
              <div className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-300 shadow-lg">
                <Image src={why.image} alt="Our crew at work" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-evergreen/50 to-transparent" />
              </div>
            </Reveal>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            {why.items.map((it, i) => (
              <Reveal key={it.title} delay={i * 80}>
                <div className={`${cardHover} group h-full p-5`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-harvest/20 to-harvest/5 text-harvest-dark transition-transform duration-300 group-hover:scale-110">
                    <Icon name={it.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-3 font-bold text-pine">{it.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{it.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
