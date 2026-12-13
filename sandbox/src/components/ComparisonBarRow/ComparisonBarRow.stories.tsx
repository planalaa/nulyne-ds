import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ComparisonBarRow } from './ComparisonBarRow';
import { ComparisonBarRowSample } from './ComparisonBarRow.preview';
import { figmaVariants } from './ComparisonBarRow.variants';

const table = { inlineSize: 'var(--sandbox-comparison-width)', borderCollapse: 'separate' as const, borderSpacing: 'var(--nl-space-md) 0' };
const meta = preview.meta({ title: 'Components/Data display/ComparisonBarRow', component: ComparisonBarRow, args: { title: '', target: 0, variance: '' }, render: (_a, { globals }) => <table style={table}><tbody><ComparisonBarRowSample tone="error" t={(en, ar) => sample(globals, en, ar)} /></tbody></table> });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <table style={table}><tbody><ComparisonBarRowSample tone={p.varianceTone} t={(en, ar) => sample(globals, en, ar)} /></tbody></table>} /> });
