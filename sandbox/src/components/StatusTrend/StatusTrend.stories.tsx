import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { StatusTrend } from './StatusTrend';

const meta = preview.meta({
  title: 'Components/Analysis parts/StatusTrend',
  component: StatusTrend,
  args: { statuses: ['success', 'warning', 'success'], label: 'Last 3 periods: on track, delayed, on track' },
  render: (args, { globals }) => <StatusTrend {...args} label={sample(globals, args.label, 'آخر 3 فترات: على المسار، متأخر، على المسار')} />,
});
/** Figma has one variant (dir). */
export const Default = meta.story({});
export const AllVariants = meta.story({});
