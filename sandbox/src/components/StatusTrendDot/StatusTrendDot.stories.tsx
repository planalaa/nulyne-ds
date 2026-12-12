import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { StatusTrendDot } from './StatusTrendDot';
import { figmaVariants } from './StatusTrendDot.variants';

const meta = preview.meta({ title: 'Components/Analysis parts/StatusTrendDot', component: StatusTrendDot, args: { tone: 'success' } });
export const Default = meta.story({});
/** All 7 Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <StatusTrendDot {...p} />} /> });
export const Empty = meta.story({ args: { tone: 'empty' } });
