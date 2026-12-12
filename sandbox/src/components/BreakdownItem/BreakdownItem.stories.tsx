import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { BreakdownItem } from './BreakdownItem';

const meta = preview.meta({
  title: 'Components/Result parts/BreakdownItem',
  component: BreakdownItem,
  args: { score: '4.0', progress: 80, hasSubtitle: true },
  render: (args, { globals }) => <BreakdownItem {...args} title={sample(globals, 'Strategic Direction', 'التوجه الاستراتيجي')} subtitle={sample(globals, '44 questions', '٤٤ سؤالاً')} />,
});
/** Figma has one variant (dir). */
export const Default = meta.story({});
export const AllVariants = meta.story({});
