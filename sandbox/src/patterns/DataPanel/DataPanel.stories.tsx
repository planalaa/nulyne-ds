import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { DataPanel } from './DataPanel';
import { DataPanelSample } from './DataPanel.preview';
import { figmaVariants } from './DataPanel.variants';

const meta = preview.meta({ title: 'Patterns/Containers/DataPanel', component: DataPanel, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><DataPanelSample p={{ content: 'table' }} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><DataPanelSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
