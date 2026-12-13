import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ValueEntryRow } from './ValueEntryRow';
import { ValueEntryRowSample } from './ValueEntryRow.preview';
import { figmaVariants } from './ValueEntryRow.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Forms and dialogs/ValueEntryRow', component: ValueEntryRow, args: { label: '', value: '' }, render: (_a, { globals }) => <div style={box}><ValueEntryRowSample mode={'edit'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><ValueEntryRowSample mode={p.mode} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
