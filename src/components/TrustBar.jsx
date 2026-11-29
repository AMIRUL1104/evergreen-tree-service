import { siteConfig } from "@/config/siteConfig";
import { container } from "@/lib/ui";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export default function TrustBar() {
  return (
    <section className="relative bg-evergreen text-white" aria-label="Trust signals">
      <div aria-hidden="true" className="h-px bg-gradient-to-r from-transparent via-harvest/60 to-transparent" />
      <div className={`${container} grid grid-cols-1 gap-3 py-8 sm:grid-cols-2 lg:grid-cols-4`}>
        {siteConfig.trust.map((t, i) => (
          <Reveal key={t.title} delay={i * 80}>
            <div className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-harvest/60 hover:bg-white/10 active:border-harvest/60">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-white/15 to-white/5 ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:ring-harvest/60">
                <Icon name={t.icon} className="h-6 w-6 text-harvest" />
              </span>
              <div>
                <p className="font-bold leading-tight">{t.title}</p>
                <p className="text-sm text-slate-300">{t.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
