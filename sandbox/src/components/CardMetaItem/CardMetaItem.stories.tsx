import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { CardMetaItem } from './CardMetaItem';
import { figmaVariants } from './CardMetaItem.variants';

type G = Record<string, unknown>;
const label = (g: G) => sample(g, '7 Pillars', '7 محاور');

const meta = preview.meta({
  title: 'Components/Card/CardMetaItem',
  component: CardMetaItem,
  args: { type: 'icon', tone: 'neutral' },
  render: (args, { globals }) => <CardMetaItem {...args} label={label(globals)} />,
});

export const Default = meta.story({});
/** Every Figma variant (without dir): icon; status × tone. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <CardMetaItem {...p} label={label(globals)} />} /> });
export const StatusWarning = meta.story({ args: { type: 'status', tone: 'warning' } });
