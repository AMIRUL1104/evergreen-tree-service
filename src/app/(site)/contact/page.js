import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { btnPrimary, card, container, sectionPad } from "@/lib/ui";
import PageHeader from "@/components/PageHeader";
import QuoteForm from "@/components/QuoteForm";

export const metadata = {
  title: "Free Estimate & Contact",
  description: `Request a free tree service estimate in ${siteConfig.city}, ${siteConfig.state}, or call ${siteConfig.phone}.`,
};

export default async function ContactPage({ searchParams }) {
  const { service } = await searchParams;
  const defaultService = siteConfig.services.some((s) => s.slug === service) ? service : "";
  const place = `${siteConfig.city}, ${siteConfig.state}`;
  // Keyless Google Maps embed of the service area. Override with siteConfig.mapEmbedUrl if needed.
  const mapSrc = siteConfig.mapEmbedUrl || `https://www.google.com/maps?q=${encodeURIComponent(place)}&z=10&output=embed`;
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

  return (
    <>
      <PageHeader title="Get Your Free Estimate" text="Tell us about your project — we'll respond quickly with a clear, upfront quote." />
      <section className={sectionPad}>
        <div className={`${container} grid gap-8 lg:grid-cols-5`}>
          <div className={`${card} p-5 sm:p-8 lg:col-span-3`}>
            <QuoteForm defaultService={defaultService} />
          </div>

          <aside className="space-y-5 lg:col-span-2">
            <div className={`${card} p-6`}>
              <h2 className="text-lg font-extrabold text-pine">Prefer to talk?</h2>
              <a href={`tel:${siteConfig.phoneHref}`} className={`${btnPrimary} mt-4 w-full`}>
                <Phone className="h-5 w-5" aria-hidden="true" /> {siteConfig.phone}
              </a>
              <p className="mt-3 text-sm text-slate-600">Emergency line answered 24/7.</p>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-pine" aria-hidden="true" /><a href={`mailto:${siteConfig.email}`} className="break-all">{siteConfig.email}</a></li>
                <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pine" aria-hidden="true" />{siteConfig.address}</li>
              </ul>
            </div>

            <div className={`${card} p-6`}>
              <h2 className="flex items-center gap-2 text-lg font-extrabold text-pine"><Clock className="h-5 w-5" aria-hidden="true" /> Business Hours</h2>
              <dl className="mt-3 space-y-2 text-sm">
                {siteConfig.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4 border-b border-slate-200 pb-2 last:border-0">
                    <dt className="font-semibold">{h.days}</dt><dd className="text-right text-slate-600">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className={`${card} overflow-hidden`}>
              <iframe
                src={mapSrc}
                title={`Service area map — ${place}`}
                loading="lazy"
                className="aspect-[4/3] w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className="flex items-center justify-between gap-3 border-t border-slate-200 p-4 text-sm">
                <span className="flex items-center gap-2 font-semibold text-pine">
                  <MapPin className="h-4 w-4" aria-hidden="true" /> Serving {place} &amp; nearby
                </span>
                <a href={mapLink} target="_blank" rel="noopener noreferrer" className="font-bold text-harvest-dark underline underline-offset-4">
                  Open map
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
