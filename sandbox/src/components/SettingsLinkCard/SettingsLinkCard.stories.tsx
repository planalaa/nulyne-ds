import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { sample } from '../shared/story';
import { SettingsLinkCard } from './SettingsLinkCard';

type G = Record<string, unknown>;
const copy = (g: G) => ({ title: sample(g, 'Roles and Permissions', 'الأدوار والصلاحيات'), description: sample(g, 'Manage Noma users roles and permissions', 'إدارة أدوار وصلاحيات مستخدمي نما') });
const meta = preview.meta({
  title: 'Components/Card/SettingsLinkCard',
  component: SettingsLinkCard,
  args: { hasAction: true, hasDescription: true },
  render: (args, { globals }) => <SettingsLinkCard {...args} {...copy(globals)} action={<Button variant="primary" size="md">{sample(globals, 'Manage Roles and Permissions', 'إدارة الأدوار والصلاحيات')}</Button>} />,
});
/** Figma has one variant (dir). */
export const Default = meta.story({});
export const AllVariants = meta.story({});
export const WholeCardLink = meta.story({ args: { hasAction: false } });
