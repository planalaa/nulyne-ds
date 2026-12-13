import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { EditionTimelineEntry } from './EditionTimelineEntry';
import { EditionTimelineEntrySample } from './EditionTimelineEntry.preview';
import { figmaVariants } from './EditionTimelineEntry.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Activity and analysis/EditionTimelineEntry', component: EditionTimelineEntry, args: { periodLabel: '', periodDate: '', editionType: '', title: '' }, render: (_a, { globals }) => <div style={box}><EditionTimelineEntrySample type={'published'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><EditionTimelineEntrySample type={p.type} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
