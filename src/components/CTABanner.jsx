import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { btnLight, btnPrimary, container } from "@/lib/ui";
import ForestSilhouette from "@/components/ForestSilhouette";
import Reveal from "@/components/Reveal";

export default function CTABanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-pine via-pine-light to-evergreen text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 top-0 h-80 w-80 animate-float rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.28),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 animate-float-reverse rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.16),transparent_70%)]" />
      <Reveal>
        <div className={`${container} relative z-10 flex flex-col items-center gap-6 pb-28 pt-14 text-center lg:flex-row lg:justify-between lg:text-left`}>
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">Ready for a safer, healthier yard?</h2>
            <p className="mt-2 text-slate-200">Free written estimates. Emergency crews on call 24/7.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/contact" className={btnPrimary}>Request Free Estimate</Link>
            <a href={`tel:${siteConfig.phoneHref}`} className={btnLight}>
              <Phone className="h-5 w-5" aria-hidden="true" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </Reveal>
      <ForestSilhouette id="cta" className="pointer-events-none absolute inset-x-0 bottom-0" />
    </section>
  );
}
