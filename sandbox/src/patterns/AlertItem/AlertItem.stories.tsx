import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { AlertItem } from './AlertItem';
import { AlertItemSample } from './AlertItem.preview';
import { figmaVariants } from './AlertItem.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Activity and analysis/AlertItem', component: AlertItem, args: { title: '' }, render: (_a, { globals }) => <div style={box}><AlertItemSample tone={'error'} live t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><AlertItemSample tone={p.tone} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
