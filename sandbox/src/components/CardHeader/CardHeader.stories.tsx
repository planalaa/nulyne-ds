import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { CardHeader } from './CardHeader';
import { figmaVariants } from './CardHeader.variants';

type G = Record<string, unknown>;
const props = (g: G) => ({ title: sample(g, 'CMMI Development v2.0', 'تطوير CMMI الإصدار 2'), badge: <Badge tone="info">{sample(g, 'Built-in', 'مدمج')}</Badge> });
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };

const meta = preview.meta({ title: 'Components/Card/CardHeader', component: CardHeader, args: { badgePosition: 'below', size: 'md', hasMenu: true }, render: (args, { globals }) => <div style={width}><CardHeader {...args} {...props(globals)} /></div> });
export const Default = meta.story({});
/** All 4 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><CardHeader {...p} hasMenu {...props(globals)} /></div>} /> });
export const BadgeAtEnd = meta.story({ args: { badgePosition: 'end' } });
