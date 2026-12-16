import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { TopBar } from './TopBar';

type G = Record<string, unknown>;
const bar = (g: G, extra = {}) => <TopBar title={sample(g, 'Admin Dashboard', 'لوحة تحكم المسؤول')} subtitle={sample(g, 'Assessment Management System', 'نظام إدارة التقييمات')} user={{ name: sample(g, 'Sara Ali', 'سارة علي'), role: sample(g, 'Admin', 'مسؤول'), initials: sample(g, 'SA', 'سع') }} {...extra} />;
const meta = preview.meta({ title: 'Components/Top bar/TopBar', component: TopBar, args: { title: '', user: { name: '' } }, render: (_a, { globals }) => bar(globals) });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
export const Minimal = meta.story({ render: (_a, { globals }) => bar(globals, { subtitle: undefined, hasUnread: false, hasThemeToggle: false, hasLanguageSwitch: false }) });
/** Name and role stay on one line: max 200 wide, then an ellipsis. */
export const LongName = meta.story({ render: (_a, { globals }) => bar(globals, { user: { name: sample(globals, 'A user with a very long display name', 'مستخدم باسم عرض طويل جداً لا يتسع له المكان'), role: sample(globals, 'Organisation A super administrator', 'المسؤول الأعلى لنظام الجهة أ بالكامل والفروع'), initials: 'SA' } }) });
