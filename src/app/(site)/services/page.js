import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { btnPrimary, cardHover, container } from "@/lib/ui";
import PageHeader from "@/components/PageHeader";
import CTABanner from "@/components/CTABanner";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "Tree Services",
  description: `Tree removal, trimming, stump grinding, emergency storm cleanup and land clearing in ${siteConfig.city}, ${siteConfig.state}.`,
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader title="Our Tree Services" text="Professional, insured and safety-first — whatever your trees need." />

      {siteConfig.services.map((s, i) => (
        <section key={s.slug} id={s.slug} className={`py-14 sm:py-16 ${i % 2 ? "bg-gradient-to-b from-white to-alabaster" : ""}`}>
          <div className={`${container} grid items-start gap-8 lg:grid-cols-2`}>
            <Reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-pine to-pine-light text-white">
                <Icon name={s.icon} className="h-7 w-7" />
              </span>
              <h2 className="mt-4 text-2xl font-extrabold text-pine sm:text-3xl">{s.title}</h2>
              <span className="mt-3 block h-1 w-14 rounded-full bg-gradient-to-r from-harvest to-amber-300" />
              <p className="mt-4 text-lg text-slate-600">{s.description}</p>
              <Link href={`/contact?service=${s.slug}`} className={`${btnPrimary} mt-6`}>
                Request Quote for This Service
              </Link>
            </Reveal>
            <Reveal delay={120}>
              <div className="space-y-4">
                {s.image && (
                  <div className="group relative aspect-[16/9] overflow-hidden rounded-2xl border border-slate-300 shadow-md">
                    <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className={`${cardHover} p-6`}>
                  <h3 className="font-bold text-pine">What&apos;s included</h3>
                  <ul className="mt-4 space-y-3">
                    {s.includes.map((x) => (
                      <li key={x} className="flex gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-harvest/15">
                          <Check className="h-3.5 w-3.5 text-harvest-dark" aria-hidden="true" />
                        </span>
                        <span>{x}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="bg-gradient-to-br from-evergreen via-pine to-pine-light py-16 text-white">
        <div className={container}>
          <h2 className="text-center text-3xl font-extrabold">Our Safety-First Process</h2>
          <span className="mx-auto mt-4 block h-1 w-16 rounded-full bg-gradient-to-r from-harvest to-amber-300" />
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.process.map((p, i) => (
              <li key={p.title}>
                <Reveal delay={i * 90}>
                  <div className="h-full rounded-2xl border-2 border-white/25 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-harvest/70 hover:bg-white/10 active:border-harvest/70">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-harvest to-amber-400 font-extrabold text-ink">{i + 1}</span>
                    <h3 className="mt-3 font-bold">{p.title}</h3>
                    <p className="mt-1 text-sm text-slate-200">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
