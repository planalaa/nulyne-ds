import { Users } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { SidebarItem } from './SidebarItem';
import { figmaVariants } from './SidebarItem.variants';

/** SidebarItems sit on the Sidebar's bg.inverse; this stand-in gives that surface. */
const panel = (node: React.ReactNode) => <div style={{ inlineSize: 'var(--nl-filter-bar-filter-width)', padding: 'var(--nl-space-sm)', backgroundColor: 'var(--nl-bg-inverse)', borderRadius: 'var(--nl-radius-md)' }}>{node}</div>;

const meta = preview.meta({ title: 'Components/Sidebar/SidebarItem', component: SidebarItem, args: { label: 'Dashboard', level: 1, isSelected: false, isCollapsed: false }, render: (args, { globals }) => panel(<SidebarItem {...args} label={sample(globals, 'Dashboard', 'لوحة التحكم')} />) });
export const Default = meta.story({});
/** All 12 Figma variants (without dir). Hover and focus are forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => panel(<SidebarItem {...p} label={sample(globals, 'Dashboard', 'لوحة التحكم')} />)} /> });
export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Selected = meta.story({ args: { isSelected: true } });
export const ParentWithBadge = meta.story({ render: (_a, { globals }) => panel(<SidebarItem icon={Users} label={sample(globals, 'Users', 'المستخدمون')} isExpanded={false} badge={<Badge>3</Badge>} />) });
