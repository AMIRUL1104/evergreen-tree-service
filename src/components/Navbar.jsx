"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/siteConfig";
import { btnOutline, btnPrimary, container } from "@/lib/ui";

function Svg({ className = "h-6 w-6", fill = "none", children }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {children}
    </svg>
  );
}
const MenuIcon = () => <Svg><path d="M4 6h16M4 12h16M4 18h16" /></Svg>;
const CloseIcon = () => <Svg><path d="M18 6 6 18M6 6l12 12" /></Svg>;
const StarIcon = ({ className }) => (
  <Svg className={className} fill="currentColor"><path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></Svg>
);
const PhoneIcon = ({ className }) => (
  <Svg className={className}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </Svg>
);
const TreeIcon = () => <Svg><path d="M12 3 6 11h3l-4 6h14l-4-6h3z" /><path d="M12 17v4" /></Svg>;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onReviews = pathname.startsWith("/review");

  const linkCls = (href) =>
    `relative rounded-md px-3 py-2 text-base font-semibold transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-harvest after:transition-transform after:duration-300 hover:after:scale-x-100 ${
      pathname === href ? "text-pine after:scale-x-100" : "text-ink hover:text-pine active:bg-pine/10"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300 bg-white">
      <div className={`${container} flex h-16 items-center justify-between gap-3`}>
        <Link href="/" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-pine to-pine-light text-white transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
            <TreeIcon />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold text-pine">{siteConfig.name}</span>
            <span className="hidden text-xs font-medium text-slate-600 sm:block">{siteConfig.tagline}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {siteConfig.nav.map((l) => (
            <Link key={l.href} href={l.href} className={linkCls(l.href)}>{l.label}</Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={`tel:${siteConfig.phoneHref}`} aria-label={`Call ${siteConfig.phone}`} className="flex items-center gap-2 font-bold text-pine transition-colors hover:text-harvest-dark">
            <PhoneIcon className="h-5 w-5" /> <span className="hidden xl:inline">{siteConfig.phone}</span>
          </a>
          <Link
            href="/reviews"
            className={`${btnOutline} !min-h-11 !gap-1.5 !px-4 !py-2 ${onReviews ? "!bg-pine !text-white" : ""}`}
          >
            <StarIcon className="h-4 w-4 text-harvest" /> Reviews
          </Link>
          <Link href="/contact" className={`${btnPrimary} !min-h-11 !py-2`}>Get Free Estimate</Link>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-lg border-2 border-pine text-pine active:bg-pine/10 lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="animate-fade-in border-t border-slate-300 bg-white lg:hidden">
          <nav className={`${container} flex flex-col gap-1 py-3`} aria-label="Mobile">
            {siteConfig.nav.map((l) => (
              <Link key={l.href} href={l.href} className={linkCls(l.href)} onClick={() => setOpen(false)}>{l.label}</Link>
            ))}
            <Link href="/reviews" className={`${btnOutline} mt-2`} onClick={() => setOpen(false)}>
              <StarIcon className="h-4 w-4 text-harvest" /> Reviews
            </Link>
            <Link href="/contact" className={`${btnPrimary} mt-2`} onClick={() => setOpen(false)}>Get Free Estimate</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
