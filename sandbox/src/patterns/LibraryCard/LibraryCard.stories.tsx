import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { LibraryCard } from './LibraryCard';
import { LibraryCardSample } from './LibraryCard.preview';
import { figmaVariants } from './LibraryCard.variants';

const box = { inlineSize: 'var(--sandbox-library-card-width)' };
const meta = preview.meta({ title: 'Patterns/Containers/LibraryCard', component: LibraryCard, args: { title: '', action: null }, render: (_a, { globals }) => <div style={box}><LibraryCardSample kind="pillar" t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 5 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><LibraryCardSample kind={p.kind} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
