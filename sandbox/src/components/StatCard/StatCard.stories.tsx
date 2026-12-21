import { GalleryVerticalEnd } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { StatCard } from './StatCard';
import { figmaVariants } from './StatCard.variants';

type G = Record<string, unknown>;
const card = (g: G, tone: 'neutral' | 'info', direction: 'increase' | 'decrease') => (
  <div style={{ inlineSize: 'var(--sandbox-stat-card-width)' }}>
    <StatCard tone={tone} title={sample(g, 'Overall Score', 'الدرجة الكلية')} value="3.7" suffix="/ 5" trend={{ direction, value: '2.56%', label: direction === 'increase' ? sample(g, 'Increased By', 'زيادة بنسبة') : sample(g, 'Decreased By', 'انخفاض بنسبة') }} />
  </div>
);
const meta = preview.meta({ title: 'Components/Data display/StatCard', component: StatCard, args: { title: '', value: '' }, render: (_a, { globals }) => card(globals, 'neutral', 'increase') });
export const Default = meta.story({});
export const WithBadge = meta.story({ render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-stat-card-width)' }}><StatCard title={sample(globals, 'Budget', 'الميزانية')} value="16.2M" badge={<Badge tone="warning">{sample(globals, 'Draft', 'مسودة')}</Badge>} /></div> });
/** All 4 Figma variants (without dir), with the trend shown. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p.tone, p.trend)} /> });
/** tone=info with the icon swapped per stat (17 Dec, LibraryTemplate): icon.info, label statCard.infoLabel (= text.info). */
export const InfoWithIcon = meta.story({ render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-stat-card-width)' }}><StatCard tone="info" icon={GalleryVerticalEnd} title={sample(globals, 'Dimensions', 'الأبعاد')} value="4" /></div> });
