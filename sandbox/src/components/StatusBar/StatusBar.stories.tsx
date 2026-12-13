import preview from '../../../.storybook/preview';
import { StatusLegendItem } from '../StatusLegendItem';
import { sample } from '../shared/story';
import { StatusBar } from './StatusBar';

type G = Record<string, unknown>;
export const statusSample = (g: G) => [
  { tone: 'completed' as const, value: 6, label: sample(g, 'Completed', 'مكتمل'), text: sample(g, '6', '٦') },
  { tone: 'success' as const, value: 16, label: sample(g, 'On track', 'على المسار'), text: sample(g, '16', '١٦') },
  { tone: 'warning' as const, value: 8, label: sample(g, 'At risk', 'معرّض للخطر'), text: sample(g, '8', '٨') },
  { tone: 'error' as const, value: 4, label: sample(g, 'Off track', 'خارج المسار'), text: sample(g, '4', '٤') },
  { tone: 'neutral' as const, value: 6, label: sample(g, 'Not started', 'لم يبدأ'), text: sample(g, '6', '٦') },
];
const bar = (g: G) => (
  <div style={{ inlineSize: 'var(--sandbox-status-bar-width)', display: 'grid', gap: 'var(--nl-space-md)' }}>
    <StatusBar label={sample(g, 'Project schedule status', 'حالة الجدول الزمني للمشاريع')} valueLabel={sample(g, 'Projects', 'المشاريع')} segments={statusSample(g)} />
    <ul style={{ margin: 0, padding: 0, display: 'flex', flexWrap: 'wrap', gap: 'var(--nl-space-md)' }}>
      {statusSample(g).map((s) => <StatusLegendItem key={s.tone} tone={s.tone} label={s.label} value={s.text} />)}
    </ul>
  </div>
);
const meta = preview.meta({ title: 'Components/Data display/StatusBar', component: StatusBar, args: { label: '', segments: [] }, render: (_a, { globals }) => bar(globals) });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
