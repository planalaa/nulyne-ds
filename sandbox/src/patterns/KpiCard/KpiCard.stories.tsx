import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { KpiCard } from './KpiCard';
import { figmaVariants } from './KpiCard.variants';

type G = Record<string, unknown>;
const card = (g: G, isExpanded: boolean, onExpandedChange?: (v: boolean) => void) => (
  <div style={{ inlineSize: 'var(--sandbox-kpi-card-width)' }}>
    <KpiCard isExpanded={isExpanded} onExpandedChange={onExpandedChange} overline={sample(g, 'Enabler: Employee Capabilities', 'الممكّن: قدرات الموظفين')} title={sample(g, 'KPI · Avg. Lead Response Time', 'المؤشر، متوسط زمن الاستجابة')} meta={sample(g, 'Execution · Direction: Lower is better', 'التنفيذ، الاتجاه: الأقل أفضل')} value="66.67%" valueLabel={sample(g, 'Performance', 'الأداء')}>
      <p style={{ margin: 0 }} dir="ltr">= Total Response Hours ÷ Leads</p>
    </KpiCard>
  </div>
);
function Live({ g }: { g: G }) { const [open, setOpen] = useState(false); return card(g, open, setOpen); }
const meta = preview.meta({ title: 'Patterns/Containers/KpiCard', component: KpiCard, args: { title: '', value: '' }, render: (_a, { globals }) => <Live g={globals} /> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p.isExpanded)} /> });
