import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { MatrixCell } from './MatrixCell';
import { figmaVariants } from './MatrixCell.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ label: sample(g, 'On track', 'على المسار'), caption: sample(g, '3 gaps · 2 recs', '٣ فجوات، ٢ توصيات') });

const meta = preview.meta({ title: 'Components/Analysis parts/MatrixCell', component: MatrixCell, args: { tone: 'success', state: 'default' }, render: (args, { globals }) => <MatrixCell {...args} {...copy(globals)} /> });
export const Default = meta.story({});
/** Every Figma variant (without dir): 6 tones × 3 states, plus empty. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <MatrixCell {...p} {...copy(globals)} />} /> });
export const Faded = meta.story({ args: { state: 'faded' } });
export const Selected = meta.story({ args: { state: 'selected' } });
export const Empty = meta.story({ args: { tone: 'empty' } });
