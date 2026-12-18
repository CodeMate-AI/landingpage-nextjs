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

// Hairline palette for the dark cards: plates take the card's own fill so they hide what is behind them
const HAIRLINE_PALETTE = {
  '--hairline-plate': '#050505',
  '--hairline-hi': '#F4F6FA',
  '--hairline-edge': '#8B8F99',
  '--hairline-mid': '#50525A',
  '--hairline-lo': '#34363D',
  '--hairline-stroke': '1',
} as React.CSSProperties;

export default function EnterpriseDiagram({ id }: { id: string }) {
  // Walks its own tour while on screen, and a real pointer takes over on hover
  return <HairlineFigure name={HAIRLINE_FIGURES[id]} className="h-full w-full" style={HAIRLINE_PALETTE} />;
}
