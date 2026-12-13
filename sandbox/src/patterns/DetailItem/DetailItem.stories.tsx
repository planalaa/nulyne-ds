import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { DetailItem } from './DetailItem';
import { DetailItemSample } from './DetailItem.preview';
import { figmaVariants } from './DetailItem.variants';

const meta = preview.meta({ title: 'Patterns/Containers/DetailItem', component: DetailItem, args: { label: '' }, render: (_a, { globals }) => <DetailItemSample p={{ layout: 'stacked', valueType: 'text', surface: 'default' }} t={(en, ar) => sample(globals, en, ar)} /> });
export const Default = meta.story({});
/** All 11 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <DetailItemSample p={p} t={(en, ar) => sample(globals, en, ar)} />} /> });
