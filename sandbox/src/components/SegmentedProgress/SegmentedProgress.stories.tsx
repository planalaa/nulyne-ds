import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { SegmentedProgress } from './SegmentedProgress';
import { figmaVariants } from './SegmentedProgress.variants';

const width = { inlineSize: 'var(--nl-filter-bar-filter-width)' };

const meta = preview.meta({
  title: 'Components/Progress/SegmentedProgress',
  component: SegmentedProgress,
  args: { value: 50, count: 10, tone: 'neutral', hasHeader: true },
  render: (args, { globals }) => <div style={width}><SegmentedProgress {...args} aria-label={sample(globals, 'Progress', 'التقدم')} /></div>,
});

export const Default = meta.story({});
/** Every Figma variant (without dir): count 10 × 11 values; count 5 × 6 values × neutral / success. */
export const AllVariants = meta.story({
  render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><SegmentedProgress {...p} aria-label={sample(globals, 'Progress', 'التقدم')} /></div>} />,
});
export const Count5 = meta.story({ args: { count: 5, value: 60 } });
export const Count5Success = meta.story({ args: { count: 5, value: 60, tone: 'success' } });
export const WithoutHeader = meta.story({ args: { hasHeader: false } });
