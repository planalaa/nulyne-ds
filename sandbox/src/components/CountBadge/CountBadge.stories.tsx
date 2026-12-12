import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { CountBadge } from './CountBadge';
import { figmaVariants } from './CountBadge.variants';

const meta = preview.meta({ title: 'Components/Top bar/CountBadge', component: CountBadge, args: { type: 'count', count: 4 } });
export const Default = meta.story({});
/** Both Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <CountBadge {...p} count={4} />} /> });
export const Overflow = meta.story({ args: { count: 12 } });
export const Dot = meta.story({ args: { type: 'dot' } });
