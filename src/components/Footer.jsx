import Link from "next/link";
import { Clock, Mail, MapPin, Phone, TreePine } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { container } from "@/lib/ui";

export default function Footer() {
  return (
    <footer className="bg-evergreen text-slate-200">
      <div className={`${container} grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4`}>
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <TreePine className="h-7 w-7 text-harvest" aria-hidden="true" />
            <span className="text-lg font-extrabold">{siteConfig.name}</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">{siteConfig.description}</p>
          <p className="mt-3 text-sm font-semibold text-white">{siteConfig.license}</p>
        </div>

        <div>
          <h3 className="font-bold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {[...siteConfig.nav, { label: "Reviews", href: "/reviews" }].map((l) => (
              <li key={l.href}><Link href={l.href} className="underline-offset-4 hover:underline">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-white">Contact</h3>
          <ul className="mt-3 space-y-3 text-sm">
            <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><a href={`mailto:${siteConfig.email}`} className="break-all">{siteConfig.email}</a></li>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />{siteConfig.address}</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-white">Hours</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {siteConfig.hours.map((h) => (
              <li key={h.days} className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" /><span><strong className="text-white">{h.days}:</strong> {h.hours}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </footer>
  );
}
