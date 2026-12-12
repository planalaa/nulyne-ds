import preview from '../../../.storybook/preview';
import { CardMetaItem } from '../CardMetaItem';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { CardMeta } from './CardMeta';
import { figmaVariants } from './CardMeta.variants';

type G = Record<string, unknown>;
const items = (g: G) => (
  <>
    <CardMetaItem label={sample(g, '7 Pillars', '٧ محاور')} />
    <CardMetaItem label={sample(g, '150 Questions', '١٥٠ سؤالاً')} />
  </>
);
const meta = preview.meta({ title: 'Components/Card/CardMeta', component: CardMeta, args: { layout: 'row' }, render: (args, { globals }) => <CardMeta {...args}>{items(globals)}</CardMeta> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <CardMeta {...p}>{items(globals)}</CardMeta>} /> });
export const Stacked = meta.story({ args: { layout: 'stacked' } });
