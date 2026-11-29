import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { container, sectionPad } from "@/lib/ui";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";

export default function ServiceAreas() {
  return (
    <section className={`${sectionPad} bg-alabaster`}>
      <div className={container}>
        <SectionTitle
          eyebrow="Service areas"
          title="Areas We Serve"
          text={`Proudly serving ${siteConfig.city}, ${siteConfig.state} and surrounding communities.`}
        />
        <ul className="mt-8 flex flex-wrap justify-center gap-3">
          {siteConfig.serviceAreas.map((a, i) => (
            <li key={a}>
              <Reveal delay={(i % 6) * 50}>
                <span className="flex items-center gap-1.5 rounded-full border-2 border-pine/30 bg-white px-4 py-2 font-semibold text-pine transition-all duration-200 hover:-translate-y-0.5 hover:border-pine hover:bg-pine hover:text-white active:bg-pine active:text-white">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> {a}
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
