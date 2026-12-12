import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { BreadcrumbItem } from './BreadcrumbItem';
import { figmaVariants } from './BreadcrumbItem.variants';

const meta = preview.meta({ title: 'Components/Breadcrumb/BreadcrumbItem', component: BreadcrumbItem, args: { type: 'link', href: '#' }, render: (args, { globals }) => <BreadcrumbItem {...args}>{sample(globals, 'Strategies', 'الاستراتيجيات')}</BreadcrumbItem> });
export const Default = meta.story({});
/** All 5 Figma variants (without dir). Hover and focus are forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <BreadcrumbItem {...p}>{sample(globals, 'Strategies', 'الاستراتيجيات')}</BreadcrumbItem>} /> });
export const Hover = meta.story({ parameters: pseudo.hover });
export const FocusVisible = meta.story({ parameters: pseudo.focusVisible });
export const Current = meta.story({ args: { type: 'current' } });
export const Ellipsis = meta.story({ args: { type: 'ellipsis' } });
