import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Sidebar } from './Sidebar';
import { SidebarSample } from './Sidebar.preview';
import { figmaVariants, type SidebarVariantProps } from './Sidebar.variants';

type G = Record<string, unknown>;
function Live({ g, product }: { g: G; product: SidebarVariantProps['product'] }) {
  const [isCollapsed, setCollapsed] = useState(false);
  return <div style={{ display: 'flex', blockSize: 'var(--sandbox-sidebar-preview-height)' }}><SidebarSample p={{ product, isCollapsed }} t={(en, ar) => sample(g, en, ar)} onCollapsedChange={setCollapsed} /></div>;
}
const meta = preview.meta({ title: 'Components/Sidebar/Sidebar', component: Sidebar, args: { user: { name: '' } }, render: (_a, { globals }) => <Live g={globals} product="insights" /> });
export const Default = meta.story({});
export const Strategy = meta.story({ render: (_a, { globals }) => <Live g={globals} product="strategy" /> });
export const StrategyWorkspace = meta.story({ render: (_a, { globals }) => <Live g={globals} product="strategyWorkspace" /> });
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ display: 'flex', paddingInlineEnd: 'var(--nl-space-md)' }}><SidebarSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
