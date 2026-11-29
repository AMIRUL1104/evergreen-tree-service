import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { cardHover, container, sectionPad } from "@/lib/ui";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function ServicesGrid() {
  return (
    <section className={`${sectionPad} bg-gradient-to-b from-alabaster to-white`}>
      <div className={container}>
        <SectionTitle
          eyebrow="What we do"
          title="Our Core Tree Services"
          text="Everything your trees and property need, from one trusted local crew."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {siteConfig.services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 90} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <article className={`${cardHover} group relative flex h-full flex-col overflow-hidden`}>
                <span aria-hidden="true" className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-harvest to-amber-300 transition-transform duration-300 group-hover:scale-x-100 group-active:scale-x-100" />
                {s.image && (
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image src={s.image} alt={s.title} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-pine to-pine-light text-white transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 group-hover:from-harvest group-hover:to-harvest-dark">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-pine">{s.title}</h3>
                  <p className="mt-2 flex-1 text-slate-600">{s.short}</p>
                  <Link
                    href={`/contact?service=${s.slug}`}
                    className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-lg border-2 border-pine px-4 font-bold text-pine transition-colors hover:bg-pine hover:text-white active:bg-pine active:text-white"
                  >
                    Get a Quote <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
