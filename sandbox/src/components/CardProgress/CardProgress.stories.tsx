import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { CardProgress } from './CardProgress';

const meta = preview.meta({
  title: 'Components/Card/CardProgress',
  component: CardProgress,
  args: { value: 40 },
  render: (args, { globals }) => <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}><CardProgress {...args} label={sample(globals, 'Progress:', 'التقدّم:')} valueText={sample(globals, '2/5 Submitted', '٢/٥ مُرسلة')} /></div>,
});
/** Figma has one variant (dir). */
export const Default = meta.story({});
export const AllVariants = meta.story({});
export const Complete = meta.story({ args: { value: 100, tone: 'success' } });
