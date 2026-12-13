import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { TableField } from './TableField';
import { TableFieldSample } from './TableField.preview';
import { figmaVariants } from './TableField.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Forms and dialogs/TableField', component: TableField, args: { title: '', columns: null, columnCount: 1 }, render: (_a, { globals }) => <div style={box}><TableFieldSample state={'filled'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><TableFieldSample state={p.state} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
