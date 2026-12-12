import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { Breadcrumb } from './Breadcrumb';

type G = Record<string, unknown>;
const items = (g: G) => [
  { label: sample(g, 'Strategies', 'الاستراتيجيات'), href: '#s' },
  { label: sample(g, 'Programs', 'البرامج'), href: '#p' },
  { label: sample(g, 'Pillars', 'المحاور'), href: '#pi' },
  { label: sample(g, 'Goals', 'الأهداف'), href: '#g' },
  { label: sample(g, 'Corporate Strategy 2026–2030', 'الاستراتيجية المؤسسية 2026–2030') },
];
const meta = preview.meta({ title: 'Components/Breadcrumb/Breadcrumb', component: Breadcrumb, args: { items: [] }, render: (_a, { globals }) => <Breadcrumb items={items(globals).slice(0, 3)} /> });
/** Figma has one variant (dir). */
export const Default = meta.story({});
export const AllVariants = meta.story({});
/** More than maxItems (4): first + "…" (a Menu) + last two. */
export const Collapsed = meta.story({ render: (_a, { globals }) => <Breadcrumb items={items(globals)} onNavigate={() => {}} /> });
