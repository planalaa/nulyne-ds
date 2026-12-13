import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { LibraryItem } from './LibraryItem';
import { LibraryItemSample } from './LibraryItem.preview';
import { figmaVariants } from './LibraryItem.variants';

const box = { inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/LibraryItem', component: LibraryItem, args: { title: '' }, render: (_a, { globals }) => <div style={box}><LibraryItemSample p={figmaVariants[0].props} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 8 Figma variants (without dir); hover and focus forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><LibraryItemSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
