import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";
import { btnLight, btnPrimary, container } from "@/lib/ui";
import QuoteForm from "@/components/QuoteForm";
import ForestSilhouette from "@/components/ForestSilhouette";

export default function Hero() {
  const { hero } = siteConfig;
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-evergreen via-pine to-pine-light text-white">
      {hero.image && (
        <>
          <Image src={hero.image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-evergreen/90 via-pine/70 to-pine/40" />
        </>
      )}
      {/* decorative: dot pattern + soft floating glows */}
      <div aria-hidden="true" className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-8 h-72 w-72 animate-float rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.30),transparent_70%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 animate-float-reverse rounded-full bg-[radial-gradient(circle,rgba(74,222,128,0.18),transparent_70%)]" />

      <div className={`${container} relative z-10 grid items-center gap-10 pb-28 pt-12 sm:pb-32 sm:pt-16 lg:grid-cols-2 lg:pb-36 lg:pt-20`}>
        <div>
          <span className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border-2 border-harvest bg-evergreen/60 px-4 py-1.5 text-sm font-bold text-white">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-harvest opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-harvest" />
            </span>
            {hero.badge}
          </span>
          <h1 className="mt-5 animate-rise text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            {hero.headline}{" "}
            <span className="bg-gradient-to-r from-harvest to-amber-300 bg-clip-text text-transparent">{siteConfig.city}</span>
          </h1>
          <p className="mt-5 max-w-xl animate-fade-up text-lg text-slate-200 [animation-delay:150ms]">{hero.sub}</p>
          <div className="mt-8 flex animate-fade-up flex-col gap-3 [animation-delay:300ms] sm:flex-row">
            <a href="#quick-quote" className={btnPrimary}>Request Free Estimate</a>
            <a href={`tel:${siteConfig.phoneHref}`} className={btnLight}>Call {siteConfig.phone}</a>
          </div>
        </div>

        {/* Glassmorphism card: frosted blur over the hero gradient + a warm glow behind it */}
        <div id="quick-quote" className="relative isolate animate-rise [animation-delay:120ms]">
          <div aria-hidden="true" className="absolute -inset-5 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_30%_20%,rgba(217,119,6,0.40),transparent_62%),radial-gradient(circle_at_85%_90%,rgba(74,222,128,0.22),transparent_60%)]" />
          <div className="rounded-2xl border border-white/25 bg-evergreen/35 bg-gradient-to-br from-white/20 via-white/10 to-white/5 p-5 text-white shadow-2xl shadow-black/40 ring-1 ring-inset ring-white/10 backdrop-blur-xl sm:p-7">
            <h2 className="text-xl font-extrabold">Get Your Free Quote</h2>
            <p className="mb-5 mt-1 text-sm text-white/75">Takes 30 seconds. We reply fast.</p>
            <QuoteForm compact glass />
          </div>
        </div>
      </div>

      <ForestSilhouette id="hero" className="pointer-events-none absolute inset-x-0 bottom-0" />
    </section>
  );
}
