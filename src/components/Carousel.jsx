"use client";

import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

// Native scroll-snap track: swipe/scroll works on touch, buttons + autoplay add animation.
const LAYOUTS = {
  // mobile 1 card · tablet 2×2 · desktop 3×2 (6 per page)
  reviews: "grid-rows-1 auto-cols-[88%] md:grid-rows-2 md:auto-cols-[calc((100%_-_1.25rem)_/_2)] lg:auto-cols-[calc((100%_-_2.5rem)_/_3)]",
  // mobile 1 · tablet 2 · desktop 3
  works: "grid-rows-1 auto-cols-[88%] md:auto-cols-[calc((100%_-_1.25rem)_/_2)] lg:auto-cols-[calc((100%_-_2.5rem)_/_3)]",
};

const arrow =
  "items-center justify-center rounded-full border-2 border-pine bg-white text-pine shadow-md transition-all hover:bg-pine hover:text-white active:scale-95 active:bg-pine active:text-white";

export default function Carousel({ children, layout = "reviews", label = "Carousel", interval = 6000 }) {
  const items = Children.toArray(children);
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const hovering = useRef(false);
  const inView = useRef(true);
  const pausedUntil = useRef(0);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [playing, setPlaying] = useState(true);

  const metrics = useCallback(() => {
    const el = trackRef.current;
    const first = el?.firstElementChild;
    if (!el || !first) return null;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const col = first.offsetWidth + gap;
    if (!col) return null;
    const visible = Math.max(1, Math.round((el.clientWidth + gap) / col));
    const totalCols = Math.max(1, Math.round((el.scrollWidth + gap) / col));
    return { el, step: visible * col, pages: Math.max(1, Math.ceil(totalCols / visible)) };
  }, []);

  const update = useCallback(() => {
    const m = metrics();
    if (!m) return;
    setPages(m.pages);
    const atEnd = m.el.scrollLeft + m.el.clientWidth >= m.el.scrollWidth - 4;
    setPage(atEnd ? m.pages - 1 : Math.min(m.pages - 1, Math.round(m.el.scrollLeft / m.step)));
  }, [metrics]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
    update();
    const el = trackRef.current;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); el.removeEventListener("scroll", onScroll); ro.disconnect(); };
  }, [update]);

  const go = useCallback((dir, byUser) => {
    const m = metrics();
    if (!m) return;
    if (byUser) pausedUntil.current = Date.now() + 12000;
    const { el, step } = m;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir > 0 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  }, [metrics]);

  // Autoplay: pauses on hover/focus/touch, when off-screen, or when the tab is hidden.
  useEffect(() => {
    if (!playing || items.length < 2) return;
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(rootRef.current);
    const id = setInterval(() => {
      if (hovering.current || !inView.current || document.hidden || Date.now() < pausedUntil.current) return;
      go(1, false);
    }, interval);
    return () => { clearInterval(id); io.disconnect(); };
  }, [playing, items.length, interval, go]);

  const goToPage = (i) => {
    const m = metrics();
    if (!m) return;
    pausedUntil.current = Date.now() + 12000;
    m.el.scrollTo({ left: i * m.step, behavior: "smooth" });
  };

  const single = pages <= 1;

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      className="relative md:px-14"
      onMouseEnter={() => { hovering.current = true; }}
      onMouseLeave={() => { hovering.current = false; }}
      onFocusCapture={() => { hovering.current = true; }}
      onBlurCapture={() => { hovering.current = false; }}
      onPointerDown={() => { pausedUntil.current = Date.now() + 12000; }}
    >
      {!single && (
        <>
          <button type="button" aria-label="Previous" onClick={() => go(-1, true)} className={`${arrow} absolute left-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 md:flex`}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button type="button" aria-label="Next" onClick={() => go(1, true)} className={`${arrow} absolute right-0 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 md:flex`}>
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        ref={trackRef}
        tabIndex={0}
        className={`-mx-1 -my-4 grid snap-x snap-mandatory grid-flow-col gap-5 overflow-x-auto scroll-smooth px-1 py-4 [scrollbar-width:none] focus-visible:outline-2 focus-visible:outline-harvest [&::-webkit-scrollbar]:hidden ${LAYOUTS[layout]}`}
      >
        {items.map((child, i) => (
          <div key={i} className="snap-start [&>*]:h-full">{child}</div>
        ))}
      </div>

      {!single && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" aria-label="Previous" onClick={() => go(-1, true)} className={`${arrow} flex h-11 w-11 md:hidden`}>
            <ChevronLeft className="h-6 w-6" />
          </button>
          {pages <= 8 ? (
            <div className="flex items-center gap-2">
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === page}
                  onClick={() => goToPage(i)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${i === page ? "w-8 bg-harvest" : "w-2.5 bg-slate-300 hover:bg-slate-400"}`}
                />
              ))}
            </div>
          ) : (
            <span className="min-w-14 text-center text-sm font-bold text-pine">{page + 1} / {pages}</span>
          )}
          <button type="button" aria-label="Next" onClick={() => go(1, true)} className={`${arrow} flex h-11 w-11 md:hidden`}>
            <ChevronRight className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause auto-scroll" : "Play auto-scroll"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-slate-600 transition-colors hover:bg-slate-100 active:bg-slate-100"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>
        </div>
      )}
    </div>
  );
}
