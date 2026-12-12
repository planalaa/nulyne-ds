import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ProgressBar } from './ProgressBar';
import { figmaVariants } from './ProgressBar.variants';

const width = { inlineSize: 'var(--nl-filter-bar-filter-width)' };

const meta = preview.meta({
  title: 'Components/Progress/ProgressBar',
  component: ProgressBar,
  args: { value: 50, size: 'md', tone: 'neutral', hasLabel: true },
  render: (args, { globals }) => <div style={width}><ProgressBar {...args} aria-label={sample(globals, 'Progress', 'التقدم')} /></div>,
});

export const Default = meta.story({});
/** Every Figma variant (without dir): size × tone × value. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><ProgressBar {...p} aria-label={sample(globals, 'Progress', 'التقدم')} /></div>} />,
});
export const SizeSm = meta.story({ args: { size: 'sm' } });
export const Success = meta.story({ args: { tone: 'success' } });
export const Warning = meta.story({ args: { tone: 'warning' } });
export const Error = meta.story({ args: { tone: 'error' } });
export const Empty = meta.story({ args: { value: 0 } });
export const Full = meta.story({ args: { value: 100 } });
export const WithoutLabel = meta.story({ args: { hasLabel: false } });
