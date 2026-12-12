import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { SortableItem } from './SortableItem';
import { figmaVariants } from './SortableItem.variants';

type G = Record<string, unknown>;
const copy = (g: G, variant: string) => ({
  title: variant === 'row' ? sample(g, 'Are policies regularly reviewed?', 'هل تتم مراجعة السياسات بانتظام؟') : sample(g, 'Strategy & Governance', 'الاستراتيجية والحوكمة'),
  description: sample(g, 'Evaluates effectiveness of governance', 'تقييم فاعلية الإدارة والحوكمة'),
  badges: <><Badge tone="accent">{sample(g, 'Yes-No', 'نعم - لا')}</Badge><Badge tone="warning">{sample(g, 'Required', 'مطلوب')}</Badge></>,
});
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };

const meta = preview.meta({ title: 'Components/Sortable list/SortableItem', component: SortableItem, args: { variant: 'nav', isSelected: false, isDragging: false }, render: (args, { globals }) => <div style={width}><SortableItem {...args} {...copy(globals, args.variant ?? 'nav')} /></div> });
export const Default = meta.story({});
/** All 11 Figma variants (without dir). Hover is forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><SortableItem {...p} {...copy(globals, p.variant)} /></div>} /> });
export const Hover = meta.story({ parameters: pseudo.hover });
export const Row = meta.story({ args: { variant: 'row' } });
export const ItemSelected = meta.story({ args: { variant: 'item', isSelected: true } });
