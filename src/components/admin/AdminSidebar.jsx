"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ExternalLink, Images, LogOut, Menu, MessageSquareQuote, ClipboardList, TreePine, X } from "lucide-react";
import { logoutAction } from "@/app/admin/actions";
import { siteConfig } from "@/config/siteConfig";

function Nav({ counts, onNavigate }) {
  const pathname = usePathname();
  const items = [
    { href: "/admin/quotes", label: "Quote Requests", icon: ClipboardList, badge: counts.newQuotes, hot: true },
    { href: "/admin/reviews", label: "Customer Reviews", icon: MessageSquareQuote, badge: counts.pendingReviews, hot: true },
    { href: "/admin/works", label: "Recent Work", icon: Images, badge: counts.works, hot: false },
  ];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 py-6">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-harvest to-amber-400 text-ink">
          <TreePine className="h-6 w-6" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="font-extrabold text-white">{siteConfig.shortName}</p>
          <p className="text-xs text-white/60">Admin Panel</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3" aria-label="Admin">
        {items.map(({ href, label, icon: Icon, badge, hot }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-all duration-200 ${
                active
                  ? "bg-gradient-to-r from-white/20 to-white/5 text-white shadow-inner ring-1 ring-white/20"
                  : "text-white/70 hover:translate-x-1 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className={`h-5 w-5 transition-colors ${active ? "text-harvest" : "group-hover:text-harvest"}`} aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {badge > 0 && (
                <span className={`min-w-6 rounded-full px-2 py-0.5 text-center text-xs font-bold ${hot ? "bg-harvest text-ink" : "bg-white/15 text-white"}`}>
                  {badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="space-y-1 border-t border-white/10 p-3">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-5 w-5" aria-hidden="true" /> View website
        </a>
        <form action={logoutAction}>
          <button className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-semibold text-white/70 transition-colors hover:bg-red-500/20 hover:text-red-100">
            <LogOut className="h-5 w-5" aria-hidden="true" /> Log out
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminSidebar({ counts }) {
  const [open, setOpen] = useState(false);
  const bg = "bg-gradient-to-b from-evergreen via-pine to-pine-light";

  return (
    <>
      {/* desktop */}
      <aside className={`${bg} sticky top-0 hidden h-screen w-64 shrink-0 lg:block`}>
        <Nav counts={counts} />
      </aside>

      {/* mobile top bar + drawer */}
      <div className={`${bg} sticky top-0 z-40 flex h-14 items-center justify-between px-4 text-white lg:hidden`}>
        <span className="flex items-center gap-2 font-extrabold"><TreePine className="h-5 w-5 text-harvest" /> Admin</span>
        <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/30 active:bg-white/10">
          <Menu className="h-5 w-5" />
        </button>
      </div>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 animate-fade-in bg-black/50" onClick={() => setOpen(false)} />
          <div className={`${bg} absolute inset-y-0 left-0 w-72 animate-fade-in shadow-2xl`}>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="absolute right-3 top-4 flex h-9 w-9 items-center justify-center rounded-lg text-white/80 active:bg-white/10">
              <X className="h-5 w-5" />
            </button>
            <Nav counts={counts} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
