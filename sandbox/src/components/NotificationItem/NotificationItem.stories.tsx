import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { NotificationItem } from './NotificationItem';
import { figmaVariants } from './NotificationItem.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({
  title: sample(g, 'New execution assigned', 'تم إسناد تنفيذ جديد'),
  message: sample(g, 'You have been assigned to Q2 2026 Organizational Assessment', 'تم إسنادك إلى تقييم المؤسسة للربع الثاني ٢٠٢٦'),
  time: sample(g, '2h ago', 'قبل ساعتين'),
});
const list = { inlineSize: 'var(--nl-filter-bar-search-max-width)', margin: 0, padding: 0 };

const meta = preview.meta({
  title: 'Components/Top bar/NotificationItem',
  component: NotificationItem,
  args: { state: 'unread', tone: 'info', dateTime: '2026-12-12T09:00' },
  render: (args, { globals }) => <ul style={list}><NotificationItem {...args} {...copy(globals)} /></ul>,
});
export const Default = meta.story({});
/** All 10 Figma variants (without dir): state × tone. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ul style={list}><NotificationItem {...p} {...copy(globals)} dateTime="2026-12-12T09:00" /></ul>} /> });
export const Read = meta.story({ args: { state: 'read' } });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
