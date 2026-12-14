import { LayoutDashboard } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Tab, TabsContext } from './Tab';
import { figmaVariants } from './Tab.variants';

type G = Record<string, unknown>;
/** Tabs (batch 8) owns the tablist and the selected value; this stand-in gives the same context. */
const InTabs = ({ selected, children }: { selected: boolean; children: React.ReactNode }) => (
  <div role="tablist" aria-label="Preview">
    <TabsContext.Provider value={{ value: selected ? 'overview' : 'other' }}>{children}</TabsContext.Provider>
  </div>
);

const meta = preview.meta({
  title: 'Components/Tabs/Tab',
  component: Tab,
  args: { value: 'overview', variant: 'segmented', hasLeadingIcon: false, hasCount: false },
  render: (args, { globals }) => (
    <InTabs selected>
      <Tab {...args} label={sample(globals as G, 'Overview', 'نظرة عامة')} leadingIcon={LayoutDashboard} count={sample(globals as G, '3', '3')} />
    </InTabs>
  ),
});
export const Default = meta.story({});
/** All 6 Figma variants (without dir): variant × state. Focus shows the selected tab focused, as in Figma. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <InTabs selected={p.isSelected}><Tab value="overview" variant={p.variant} label={sample(globals as G, 'Overview', 'نظرة عامة')} /></InTabs>} />,
});
export const Underline = meta.story({ args: { variant: 'underline' } });
export const WithIconAndCount = meta.story({ args: { hasLeadingIcon: true, hasCount: true, 'aria-label': 'Overview, 3 items' } });
