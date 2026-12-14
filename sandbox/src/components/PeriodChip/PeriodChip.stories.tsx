import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { PeriodChip } from './PeriodChip';
import { figmaVariants } from './PeriodChip.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ label: sample(g, 'Jan', 'يناير'), date: sample(g, '31 Jan', '31 يناير'), count: sample(g, '3', '3') });

const meta = preview.meta({
  title: 'Components/Analysis parts/PeriodChip',
  component: PeriodChip,
  args: { status: 'published', hasDraft: false, hasCount: false },
  render: (args, { globals }) => <PeriodChip {...args} {...copy(globals)} />,
});

export const Default = meta.story({});
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <PeriodChip {...p} {...copy(globals)} />} /> });
export const WithDraft = meta.story({ args: { hasDraft: true } });
export const WithCount = meta.story({ args: { hasCount: true } });
