import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ChangeLine } from './ChangeLine';
import { figmaVariants } from './ChangeLine.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ label: sample(g, 'Project Status:', 'حالة المشروع:'), oldValue: sample(g, 'On Track', 'على المسار'), newValue: sample(g, 'At Risk', 'معرّض للخطر') });

const meta = preview.meta({
  title: 'Components/Activity & RACI/ChangeLine',
  component: ChangeLine,
  args: { tone: 'neutral', hasOldValue: true },
  render: (args, { globals }) => <ChangeLine {...args} {...copy(globals)} />,
});

export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ChangeLine {...p} {...copy(globals)} />} /> });
export const Muted = meta.story({ args: { tone: 'muted' } });
export const WithoutOldValue = meta.story({ args: { hasOldValue: false } });
