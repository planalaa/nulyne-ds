import preview from '../../../.storybook/preview';
import { ComparisonBarRowSample } from '../ComparisonBarRow/ComparisonBarRow.preview';
import { sample } from '../shared/story';
import { ComparisonBarChart } from './ComparisonBarChart';

const meta = preview.meta({
  title: 'Components/Data display/ComparisonBarChart',
  component: ComparisonBarChart,
  args: { label: '', children: null },
  render: (_a, { globals }) => {
    const t = (en: string, ar: string) => sample(globals, en, ar);
    return (
      <div style={{ inlineSize: 'var(--sandbox-comparison-width)' }}>
        <ComparisonBarChart label={t('KPI target vs actual', 'المستهدف مقابل الفعلي للمؤشرات')}>
          <ComparisonBarRowSample tone="error" t={t} />
          <ComparisonBarRowSample tone="success" t={t} />
          <ComparisonBarRowSample tone="neutral" t={t} />
        </ComparisonBarChart>
      </div>
    );
  },
});
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
