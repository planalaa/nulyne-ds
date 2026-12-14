import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { Alert } from '../Alert';
import { Badge } from '../Badge';
import { Breadcrumb } from '../Breadcrumb';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { PageHeader } from './PageHeader';
import { figmaVariants } from './PageHeader.variants';

type G = Record<string, unknown>;
function ListHeader({ g }: { g: G }) {
  const [view, setView] = useState<'grid' | 'list'>('grid');
  return <PageHeader title={sample(g, 'Assessment Models Library', 'مكتبة نماذج التقييم')} description={sample(g, 'Choose from built-in models or create your own assessment framework', 'اختر من النماذج المدمجة أو أنشئ إطار تقييم خاصاً بك')} viewToggle={{ value: view, onChange: setView }} primaryAction={<Button size="lg" hasLeadingIcon leadingIcon={Plus}>{sample(g, 'Build New Model', 'إنشاء نموذج جديد')}</Button>} />;
}
const detail = (g: G, extra = {}) => (
  <PageHeader
    type="detail"
    title={sample(g, 'Q2 2026 Strategic Planning Workshop', 'ورشة التخطيط الاستراتيجي للربع الثاني 2026')}
    badge={<Badge>{sample(g, 'Draft', 'مسودة')}</Badge>}
    description={sample(g, 'Assessment: CMMI Development v2.0', 'التقييم: CMMI Development v2.0')}
    backLink={{ label: sample(g, 'Back to Workshops', 'العودة إلى ورش العمل'), href: '#' }}
    secondaryAction={<Button variant="neutral" size="lg" hasLeadingIcon leadingIcon={Pencil}>{sample(g, 'Edit Workshop', 'تعديل الورشة')}</Button>}
    primaryAction={<Button variant="errorOutline" size="lg" hasLeadingIcon leadingIcon={Trash2}>{sample(g, 'Delete', 'حذف')}</Button>}
    {...extra}
  />
);
const meta = preview.meta({ title: 'Components/Page header & footer/PageHeader', component: PageHeader, args: { title: '' }, render: (_a, { globals }) => <ListHeader g={globals} /> });
export const Default = meta.story({});
export const Detail = meta.story({ render: (_a, { globals }) => detail(globals) });
export const DetailWithEverything = meta.story({
  render: (_a, { globals: g }) =>
    detail(g, {
      backLink: undefined,
      breadcrumb: <Breadcrumb items={[{ label: sample(g, 'Workflows', 'سير العمل'), href: '#' }, { label: sample(g, 'Employee onboarding', 'تهيئة الموظفين') }]} />,
      meta: [sample(g, 'Process: employeeOnboarding', 'العملية: \u200FemployeeOnboarding'), sample(g, 'Created 14 May 2026', 'أُنشئ في 14 مايو 2026')],
      statusRow: <><Badge tone="success">{sample(g, 'Active', 'نشط')}</Badge><Badge tone="info">{sample(g, 'Org Strategy', 'استراتيجية المؤسسة')}</Badge></>,
      tertiaryAction: <Button variant="neutral" size="lg">{sample(g, 'Pause workflow', 'إيقاف سير العمل')}</Button>,
      alert: <Alert tone="warning" title={sample(g, 'Version 8 is the only allowed draft.', 'الإصدار 8 هو المسودة الوحيدة المسموح بها.')} />,
    }),
});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-page-header-preview-width)', maxInlineSize: '100%' }}>{p.type === 'detail' ? detail(globals) : <ListHeader g={globals} />}</div>} /> });
