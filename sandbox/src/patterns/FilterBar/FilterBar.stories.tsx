import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { FilterBar } from './FilterBar';
import { FilterBarSample } from './FilterBar.preview';
import { figmaVariants } from './FilterBar.variants';

const meta = preview.meta({ title: 'Patterns/Data blocks/FilterBar', component: FilterBar, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><FilterBarSample p={{ layout: 'inline' }} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-content-width)' }}><FilterBarSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
