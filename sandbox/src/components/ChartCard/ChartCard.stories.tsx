import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { BarChartSample } from '../BarChart/BarChart.preview';
import { Select } from '../Select';
import { sample } from '../shared/story';
import { ChartCard } from './ChartCard';

type G = Record<string, unknown>;
const card = (g: G, extra = {}) => {
  const t = (en: string, ar: string) => sample(g, en, ar);
  return (
    <div style={{ inlineSize: 'var(--sandbox-chart-card-width)' }}>
      <ChartCard title={t('Current vs Target Level', 'المستوى الحالي مقابل المستهدف')} legend={[t('Current Level', 'المستوى الحالي'), t('Target Level', 'المستوى المستهدف')]} {...extra}>
        <BarChartSample p={{ palette: 'series' }} t={t} />
      </ChartCard>
    </div>
  );
};
const meta = preview.meta({ title: 'Components/Data display/ChartCard', component: ChartCard, args: { title: '', children: null }, render: (_a, { globals }) => card(globals) });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
export const WithCountCaptionFilter = meta.story({
  render: (_a, { globals: g }) =>
    card(g, {
      count: <Badge tone="info">{sample(g, '3 Assessments', '3 تقييمات')}</Badge>,
      caption: sample(g, 'Y axis = Score   X axis = Pillars', 'المحور الصادي = الدرجة   المحور السيني = الركائز'),
      filter: <Select size="sm" hasLabel={false} aria-label={sample(g, 'Period', 'الفترة')} value="q2" options={[{ value: 'q2', label: sample(g, 'Q2 2026', 'الربع الثاني 2026') }, { value: 'q1', label: sample(g, 'Q1 2026', 'الربع الأول 2026') }]} />,
    }),
});
