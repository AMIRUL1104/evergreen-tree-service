import Link from "next/link";
import { Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { btnOutline, btnPrimary } from "@/lib/ui";

export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-pine bg-white px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] sm:hidden">
      <div className="grid grid-cols-2 gap-2">
        <a href={`tel:${siteConfig.phoneHref}`} className={btnOutline}>
          <Phone className="h-5 w-5" aria-hidden="true" /> Call Now
        </a>
        <Link href="/contact" className={btnPrimary}>Free Quote</Link>
      </div>
    </div>
  );
}
