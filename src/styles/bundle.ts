/**
 * Style bundle for this project: Brutalist Bold
 * Hard edges, thick borders, box shadows offset. Loud and confident.
 *
 * Import the classes you need:
 *   import { BUNDLE } from "@/styles/bundle";
 *   <button className={BUNDLE.buttonPrimary}>Click me</button>
 *
 * This keeps every component consistent with the chosen design direction.
 */

export const BUNDLE = {
  "buttonPrimary": "inline-flex items-center justify-center gap-2 rounded-none border-2 border-current bg-current text-slate-950 px-6 py-3 font-bold uppercase tracking-wider text-sm shadow-[6px_6px_0_currentColor] hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[3px_3px_0_currentColor] transition-all",
  "buttonSecondary": "inline-flex items-center justify-center gap-2 rounded-none border-2 border-white bg-transparent text-white px-6 py-3 font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-slate-950 transition-colors",
  "buttonGhost": "inline-flex items-center gap-1 text-white uppercase tracking-wider text-sm font-bold border-b-2 border-current pb-0.5 hover:text-current transition-colors",
  "buttonIcon": "flex items-center justify-center size-11 rounded-none border-2 border-white bg-transparent text-white hover:bg-white hover:text-slate-950 transition-colors",
  "card": "rounded-none border-2 border-white bg-slate-900 p-6",
  "cardHover": "rounded-none border-2 border-white bg-slate-900 p-6 transition-all hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[8px_8px_0_white]",
  "cardFeatured": "rounded-none border-2 border-current bg-slate-950 text-current p-8 shadow-[8px_8px_0_currentColor]",
  "hero": "text-6xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] text-white",
  "sectionHeading": "text-4xl md:text-6xl font-black uppercase tracking-tight text-white",
  "cardHeading": "text-xl font-black uppercase tracking-wide text-white",
  "eyebrow": "text-xs font-black uppercase tracking-[0.3em] text-current",
  "body": "text-base text-slate-300 leading-relaxed",
  "bodyLead": "text-lg md:text-xl text-slate-200 font-medium",
  "bodyMuted": "text-sm text-slate-400 uppercase tracking-wider",
  "divider": "h-0.5 bg-white",
  "sectionBg": "bg-slate-950",
  "iconWrap": "flex items-center justify-center size-12 rounded-none border-2 border-current text-current",
  "badge": "inline-flex items-center gap-1 rounded-none border-2 border-white px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white",
  "badgeAccent": "inline-flex items-center gap-1 rounded-none bg-current px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-950",
  "input": "w-full rounded-none border-2 border-white/30 bg-transparent px-4 py-3 text-white placeholder:text-white/40 focus:border-white focus:outline-none transition-colors",
  "label": "text-xs font-black uppercase tracking-[0.2em] text-white/70 mb-2 block"
} as const;

export const BUNDLE_ID = "brutalist-bold";
export const BUNDLE_NAME = "Brutalist Bold";
