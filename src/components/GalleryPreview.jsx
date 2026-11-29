import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { btnOutline, container, sectionPad } from "@/lib/ui";
import BeforeAfter from "@/components/BeforeAfter";
import Carousel from "@/components/Carousel";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function GalleryPreview({ works }) {
  return (
    <section className={`${sectionPad} bg-gradient-to-b from-white to-alabaster`}>
      <div className={container}>
        <SectionTitle
          eyebrow="Our work"
          title="Recent Work: Before & After"
          text="Real jobs, real transformations from homes in your area."
        />
        <Reveal className="mt-12">
          <Carousel layout="works" label="Recent work">
            {works.slice(0, 6).map((g) => <BeforeAfter key={g.id} item={g} />)}
          </Carousel>
        </Reveal>
        <div className="mt-10 text-center">
          <Link href="/gallery" className={btnOutline}>
            View Full Gallery <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
