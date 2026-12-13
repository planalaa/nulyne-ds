import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { CardGrid } from './CardGrid';
import { CardGridSample } from './CardGrid.preview';
import { figmaVariants } from './CardGrid.variants';

const meta = preview.meta({ title: 'Patterns/Containers/CardGrid', component: CardGrid, args: { children: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><CardGridSample columns={3} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><CardGridSample columns={p.columns} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
