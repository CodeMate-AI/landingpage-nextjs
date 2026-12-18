import React from 'react';
import HairlineFigure, { type HairlineFigureName } from '@/components/hairline/HairlineFigure';

// Capabilities pictured by an animated Hairline figure instead of a static line diagram
const HAIRLINE_FIGURES: Record<string, HairlineFigureName> = {
  'agent-orchestration': 'orchestrate',
  'human-in-the-loop': 'approve',
  'enterprise-integrations': 'integrate',
  'shared-context': 'context',
};

// Hairline palette for the dark cards: plates take the card's own fill so they hide what is behind them
const HAIRLINE_PALETTE = {
  '--hairline-plate': '#050505',
  '--hairline-hi': '#F4F6FA',
  '--hairline-edge': '#8B8F99',
  '--hairline-mid': '#50525A',
  '--hairline-lo': '#34363D',
  '--hairline-stroke': '1',
} as React.CSSProperties;

/** Whether this capability is drawn as a Hairline figure, which needs a taller 5:4 slot than the line diagrams */
export const isHairlineDiagram = (id: string) => id in HAIRLINE_FIGURES;

// Small line diagrams that picture each enterprise capability; one 160x80 canvas so every card lines up
const DIAGRAMS: Record<string, React.ReactNode> = {
  // A central orchestrator linked to four agents
  'agent-orchestration': (
    <>
      <circle cx="80" cy="40" r="9" />
      <circle cx="80" cy="40" r="3" className="fill-current" />
      <circle cx="26" cy="16" r="5" />
      <circle cx="26" cy="64" r="5" />
      <circle cx="134" cy="16" r="5" />
      <circle cx="134" cy="64" r="5" />
      <path d="M31 19 L72 35 M31 61 L72 45 M129 19 L88 35 M129 61 L88 45" />
    </>
  ),
  // Work flows through an approval gate (diamond with a check) before it continues
  'human-in-the-loop': (
    <>
      <circle cx="22" cy="40" r="6" />
      <path d="M28 40 H62" />
      <path d="M80 20 L100 40 L80 60 L60 40 Z" />
      <path d="M72 40 L78 46 L89 34" />
      <path d="M100 40 H132" />
      <rect x="132" y="34" width="12" height="12" rx="2" />
    </>
  ),
  // Existing tools on both sides joined to one shared bus
  'enterprise-integrations': (
    <>
      <path d="M80 8 V72" />
      <rect x="66" y="30" width="28" height="20" rx="3" className="fill-black" />
      <rect x="14" y="10" width="20" height="14" rx="3" />
      <rect x="14" y="33" width="20" height="14" rx="3" />
      <rect x="14" y="56" width="20" height="14" rx="3" />
      <rect x="126" y="10" width="20" height="14" rx="3" />
      <rect x="126" y="33" width="20" height="14" rx="3" />
      <rect x="126" y="56" width="20" height="14" rx="3" />
      <path d="M34 17 H56 V40 H66 M34 40 H66 M34 63 H56 V40 M126 17 H104 V40 H94 M126 40 H94 M126 63 H104 V40" />
    </>
  ),
  // Stacked layers of knowledge feeding one context
  'shared-context': (
    <>
      <path d="M80 50 L124 62 L80 74 L36 62 Z" className="fill-black" />
      <path d="M80 36 L124 48 L80 60 L36 48 Z" className="fill-black" />
      <path d="M80 22 L124 34 L80 46 L36 34 Z" className="fill-black" />
      <path d="M80 8 L124 20 L80 32 L36 20 Z" className="fill-black" />
    </>
  ),
  // Servers sitting inside your own boundary
  'on-premise': (
    <>
      <rect x="28" y="6" width="104" height="68" rx="6" strokeDasharray="4 4" />
      <rect x="52" y="16" width="56" height="14" rx="3" />
      <rect x="52" y="33" width="56" height="14" rx="3" />
      <rect x="52" y="50" width="56" height="14" rx="3" />
      <circle cx="60" cy="23" r="1.5" className="fill-current" />
      <circle cx="60" cy="40" r="1.5" className="fill-current" />
      <circle cx="60" cy="57" r="1.5" className="fill-current" />
    </>
  ),
  // A private boundary linked to a public cloud
  hybrid: (
    <>
      <rect x="10" y="14" width="52" height="52" rx="6" strokeDasharray="4 4" />
      <rect x="22" y="24" width="28" height="10" rx="2" />
      <rect x="22" y="40" width="28" height="10" rx="2" />
      <path d="M62 40 H98" />
      <circle cx="80" cy="40" r="2.5" className="fill-current" />
      <path d="M104 58 H140 a10 10 0 0 0 1-19.9 A14 14 0 0 0 114 36 a11 11 0 0 0-10 22 Z" />
    </>
  ),
  // A cloud with workloads hanging off it
  cloud: (
    <>
      <path d="M60 40 H100 a11 11 0 0 0 1-21.9 A16 16 0 0 0 70 16 a12 12 0 0 0-10 24 Z" />
      <path d="M80 40 V54 M52 54 H108 M52 54 V62 M80 54 V62 M108 54 V62" />
      <rect x="44" y="62" width="16" height="10" rx="2" />
      <rect x="72" y="62" width="16" height="10" rx="2" />
      <rect x="100" y="62" width="16" height="10" rx="2" />
    </>
  ),
};

export default function EnterpriseDiagram({ id }: { id: string }) {
  const figure = HAIRLINE_FIGURES[id];
  // Animated figure: walks its own tour while on screen, and a real pointer takes over on hover
  if (figure) return <HairlineFigure name={figure} className="h-full w-full" style={HAIRLINE_PALETTE} />;

  return (
    <svg
      viewBox="0 0 160 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      // Strokes brighten on hover through the parent's group class
      className="h-full w-full text-white/40 transition-colors duration-300 group-hover:text-white/80"
    >
      {DIAGRAMS[id]}
    </svg>
  );
}
