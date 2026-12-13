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

/** Figma sample (members table). Arabic names from Figma; dates Arabic-Indic, counts Arabic-Indic. */
export function DataPanelSample({ p, t }: { p: DataPanelVariantProps; t: (en: string, ar: string) => string }) {
  const rows: [string, string, string, string, number, string, string][] = [
    ['Hana Ali', 'هناء علي', 'hana@example.com', 'HA', 8, '09/02/2025', '٠٩/٠٢/٢٠٢٥'],
    ['Omar Saleh', 'عمر صالح', 'omar@example.com', 'OS', 5, '25/01/2026', '٢٥/٠١/٢٠٢٦'],
    ['Lina Haddad', 'لينا حداد', 'lina@example.com', 'LH', 12, '15/10/2025', '١٥/١٠/٢٠٢٥'],
    ['Sami Nour', 'سامي نور', 'sami@example.com', 'SN', 7, '10/03/2026', '١٠/٠٣/٢٠٢٦'],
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
              <TableCell align="end" text={t(String(n), n.toLocaleString('ar-EG'))} isSelected={i === 2} />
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
