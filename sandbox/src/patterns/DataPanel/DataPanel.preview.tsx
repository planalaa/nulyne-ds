import { Plus } from 'lucide-react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EmptyState } from '../../components/EmptyState';
import { Pagination } from '../../components/Pagination';
import { TableCell } from '../../components/TableCell';
import { TableHeaderCell } from '../../components/TableHeaderCell';
import { FilterBarSample } from '../FilterBar/FilterBar.preview';
import { DataPanel } from './DataPanel';
import type { DataPanelVariantProps } from './DataPanel.variants';

/** Figma sample (members table). Arabic names from Figma; numbers Latin (Mustafa #23). */
export function DataPanelSample({ p, t }: { p: DataPanelVariantProps; t: (en: string, ar: string) => string }) {
  const rows: [string, string, string, string, number, string, string][] = [
    ['Huda Majid', 'هدى ماجد', 'huda@example.com', 'HM', 8, '09/02/2025', '09/02/2025'],
    ['Nadia Samir', 'نادية سمير', 'nadia@example.com', 'NS', 5, '25/01/2026', '25/01/2026'],
    ['Rami Sabri', 'رامي صبري', 'rami@example.com', 'RS', 12, '15/10/2025', '15/10/2025'],
    ['Karim Adel', 'كريم عادل', 'karim@example.com', 'KA', 7, '10/03/2026', '10/03/2026'],
  ];
  return (
    <DataPanel
      title={t('Assessments History', 'سجل التقييمات')}
      content={p.content}
      filterBar={<FilterBarSample p={{ layout: 'inline' }} t={t} />}
      empty={<EmptyState title={t('No assessments yet', 'لا توجد تقييمات بعد')} description={t('Create your first assessment to start measuring maturity.', 'أنشئ أول تقييم لبدء قياس النضج.')} action={<Button hasLeadingIcon leadingIcon={Plus}>{t('Create assessment', 'إنشاء تقييم')}</Button>} />}
      pagination={<Pagination page={1} pageCount={12} />}
    >
      <table>
        <thead>
          <tr>
            <TableHeaderCell type="checkbox" checkboxLabel={t('Select all rows', 'تحديد كل الصفوف')} />
            <TableHeaderCell sort="none">{t('Name', 'الاسم')}</TableHeaderCell>
            <TableHeaderCell align="end">{t('Total Users', 'عدد المستخدمين')}</TableHeaderCell>
            <TableHeaderCell sort="descending">{t('Date Added', 'تاريخ الإضافة')}</TableHeaderCell>
            <TableHeaderCell>{t('Status', 'الحالة')}</TableHeaderCell>
            <TableHeaderCell align="end">{t('Actions', 'الإجراءات')}</TableHeaderCell>
          </tr>
        </thead>
        <tbody>
          {rows.map(([en, ar, email, ini, n, d, dAr], i) => (
            <tr key={i}>
              <TableCell type="checkbox" checkboxLabel={t(`Select ${en}`, `تحديد ${ar}`)} checked={i === 2} isSelected={i === 2} />
              <TableCell type="avatar" title={t(en, ar)} subtitle={email} isSelected={i === 2} />
              <TableCell align="end" text={String(n)} isSelected={i === 2} />
              <TableCell text={t(d, dAr)} isSelected={i === 2} />
              <TableCell type="badge" badge={<Badge tone="success">{t('Active', 'نشط')}</Badge>} isSelected={i === 2} />
              <TableCell type="menu" align="end" isSelected={i === 2} />
            </tr>
          ))}
        </tbody>
      </table>
    </DataPanel>
  );
}
