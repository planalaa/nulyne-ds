import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { GanttRow } from './GanttRow';
import { GanttRowSample } from './GanttRow.preview';
import { figmaVariants } from './GanttRow.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/GanttRow', component: GanttRow, args: { title: '', progress: 0, start: 0, end: 1 }, render: (_a, { globals }) => <div style={box}><GanttRowSample p={figmaVariants[1].props} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 20 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><GanttRowSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
