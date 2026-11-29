import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { btnOutline, container, sectionPad } from "@/lib/ui";
import BeforeAfter from "@/components/BeforeAfter";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function GalleryPreview() {
  return (
    <section className={`${sectionPad} bg-gradient-to-b from-white to-alabaster`}>
      <div className={container}>
        <SectionTitle
          eyebrow="Our work"
          title="Recent Work: Before & After"
          text="Real jobs, real transformations from homes in your area."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.gallery.slice(0, 4).map((g, i) => (
            <Reveal key={g.id} delay={i * 90}><BeforeAfter item={g} /></Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/gallery" className={btnOutline}>
            View Full Gallery <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
