import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { TooltipListItem } from './TooltipListItem';
import { figmaVariants } from './TooltipListItem.variants';

type G = Record<string, unknown>;
const label = (g: G) => sample(g, 'Mobile Case Status Notifications', 'إشعارات حالة الطلب عبر الجوال');
/** The item sits on the Tooltip's bg.inverse; this stand-in gives that surface. */
const box = { margin: 0, padding: 'var(--nl-space-sm)', inlineSize: 'var(--nl-tooltip-max-width)', backgroundColor: 'var(--nl-bg-inverse)', borderRadius: 'var(--nl-radius-md)' };

const meta = preview.meta({ title: 'Components/Tooltip/TooltipListItem', component: TooltipListItem, args: { tone: 'neutral' }, render: (args, { globals }) => <ul style={box}><TooltipListItem {...args}>{label(globals)}</TooltipListItem></ul> });
export const Default = meta.story({});
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ul style={box}><TooltipListItem {...p}>{label(globals)}</TooltipListItem></ul>} /> });
export const Severe = meta.story({ args: { tone: 'severe' } });
