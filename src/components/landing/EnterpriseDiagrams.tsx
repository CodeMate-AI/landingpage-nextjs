import React from 'react';
import HairlineFigure, { type HairlineFigureName } from '@/components/hairline/HairlineFigure';

// The animated Hairline figure that pictures each enterprise capability and deployment option
const HAIRLINE_FIGURES: Record<string, HairlineFigureName> = {
  'agent-orchestration': 'orchestrate',
  'human-in-the-loop': 'approve',
  'enterprise-integrations': 'integrate',
  'shared-context': 'context',
  'on-premise': 'rack',
  hybrid: 'hybrid',
  cloud: 'cloud',
};

// Solid fill of the enterprise cards, shared with the figures' plates so a plate never shows as a patch on its card
export const ENTERPRISE_CARD_FILL = '#121214';

// Hairline palette in the landing page's neutral greys: plates take the card's solid fill so they hide what is behind them, and the lit part is plain white
const HAIRLINE_PALETTE = {
  '--hairline-plate': ENTERPRISE_CARD_FILL,
  '--hairline-hi': '#FFFFFF',
  '--hairline-edge': '#9A9CA3',
  '--hairline-mid': '#55575E',
  '--hairline-lo': '#36383E',
  '--hairline-stroke': '1',
} as React.CSSProperties;

export default function EnterpriseDiagram({ id }: { id: string }) {
  // Walks its own tour while on screen, and a real pointer takes over on hover
  return <HairlineFigure name={HAIRLINE_FIGURES[id]} className="h-full w-full" style={HAIRLINE_PALETTE} />;
}
