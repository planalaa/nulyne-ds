import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { StatRow } from './StatRow';
import { StatRowSample } from './StatRow.preview';
import { figmaVariants } from './StatRow.variants';

const box = { inlineSize: 'var(--sandbox-content-width)' };
const meta = preview.meta({ title: 'Patterns/Data blocks/StatRow', component: StatRow, args: { children: null }, render: (_a, { globals }) => <div style={box}><StatRowSample count={4} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 4 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><StatRowSample count={p.count} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
