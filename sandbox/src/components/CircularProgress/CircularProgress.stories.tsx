import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { CircularProgress } from './CircularProgress';
import { figmaVariants } from './CircularProgress.variants';

const meta = preview.meta({
  title: 'Components/Progress/CircularProgress',
  component: CircularProgress,
  args: { value: 75, size: 'sm', tone: 'neutral', hasLabel: true },
  render: (args, { globals }) => <CircularProgress {...args} aria-label={sample(globals, 'Progress', 'التقدم')} />,
});

export const Default = meta.story({});
/** Every Figma variant (no dir): size × tone × value. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <CircularProgress {...p} aria-label={sample(globals, 'Progress', 'التقدم')} />} />,
});
export const SizeMd = meta.story({ args: { size: 'md' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
export const Success = meta.story({ args: { tone: 'success' } });
export const Warning = meta.story({ args: { tone: 'warning' } });
export const Error = meta.story({ args: { tone: 'error' } });
export const CustomLabel = meta.story({ args: { size: 'lg', value: 60, label: '3/5' } });
export const WithoutLabel = meta.story({ args: { hasLabel: false } });
