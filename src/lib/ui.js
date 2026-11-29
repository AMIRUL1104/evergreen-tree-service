// Shared Tailwind class strings (keeps components DRY without a UI library).
const btnBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border-2 px-5 py-3 text-base font-bold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-harvest disabled:opacity-60";

// Amber gradient + dark text (passes contrast); white text on dark-amber hover/active.
export const btnPrimary = `${btnBase} border-harvest bg-gradient-to-r from-harvest to-amber-400 text-ink shadow-md shadow-harvest/30 hover:-translate-y-0.5 hover:border-harvest-dark hover:from-harvest-dark hover:to-harvest-dark hover:text-white hover:shadow-lg active:translate-y-0 active:border-harvest-dark active:from-harvest-dark active:to-harvest-dark active:text-white`;
export const btnOutline = `${btnBase} border-pine bg-white text-pine hover:-translate-y-0.5 hover:bg-pine hover:text-white hover:shadow-md active:translate-y-0 active:bg-pine active:text-white`;
export const btnLight = `${btnBase} border-white/70 bg-white/5 text-white hover:-translate-y-0.5 hover:bg-white hover:text-pine active:translate-y-0 active:bg-white active:text-pine`;
export const card = "rounded-2xl border border-slate-300 bg-white shadow-sm";
export const cardHover = `${card} transition-all duration-300 hover:-translate-y-1 hover:border-pine/50 hover:shadow-xl active:-translate-y-0.5 active:border-pine/50`;
export const input =
  "w-full min-h-12 rounded-lg border-2 border-slate-300 bg-white px-3.5 py-3 text-base text-ink placeholder:text-slate-500 focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/25";
export const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
export const sectionPad = "py-16 sm:py-20";
export const inputGlass =
  "w-full min-h-12 rounded-lg border border-white/30 bg-white/10 px-3.5 py-3 text-base text-white placeholder:text-white/60 transition-colors focus:border-harvest focus:bg-white/15 focus:outline-none focus:ring-2 focus:ring-harvest/40 [&>option]:bg-white [&>option]:text-ink [&:-webkit-autofill]:[-webkit-text-fill-color:#fff] [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_rgba(20,61,43,0.95)]";
