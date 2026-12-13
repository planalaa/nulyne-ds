import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { CoverageGrid } from './CoverageGrid';
import { CoverageGridSample } from './CoverageGrid.preview';

const meta = preview.meta({ title: 'Patterns/Activity and analysis/CoverageGrid', component: CoverageGrid, args: { label: '', counts: [], rows: [], legend: [] }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' }}><CoverageGridSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
