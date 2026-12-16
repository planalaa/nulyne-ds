import { TableCell } from '../../components/TableCell';
import { TableHeaderCell } from '../../components/TableHeaderCell';
import { TableField } from './TableField';
import type { TableFieldVariantProps } from './TableField.variants';

type T = (en: string, ar: string) => string;
/** Figma sample (Arabic title from Figma; program names our own; weights are percentages, Latin). */
export function ProgramsField({ t, state = 'filled' }: { t: T; state?: TableFieldVariantProps['state'] }) {
  const rows: [string, string, string][] = [['Vision 2030', 'رؤية 2030', '20'], ['National Digital Transformation Program', 'برنامج التحول الرقمي الوطني', '15'], ['Quality of Life Program', 'برنامج جودة الحياة', '10']];
  return (
    <TableField title={t('Contributing Programs', 'البرامج المساهمة')} count={state === 'empty' ? t('0', '0') : t('3', '3')} addLabel={t('Add Program', 'إضافة برنامج')} columnCount={3}
      columns={<><TableHeaderCell>{t('Program', 'البرنامج')}</TableHeaderCell><TableHeaderCell>{t('Contribution Weight', 'وزن المساهمة')}</TableHeaderCell><TableHeaderCell><span className="nl-visually-hidden">{t('Actions', 'الإجراءات')}</span></TableHeaderCell></>}
      emptyText={t('No programs added yet.', 'لم تتم إضافة برامج بعد.')}>
      {state === 'empty' ? undefined : rows.map(([en, ar, w]) => <tr key={en}><TableCell text={t(en, ar)} /><TableCell type="input" value={w} suffix="%" fieldLabel={t(`Weight of ${en}`, `وزن ${ar}`)} /><TableCell type="actions" actions={['delete']} deleteLabel={t(`Remove ${en}`, `إزالة ${ar}`)} /></tr>)}
    </TableField>
  );
}
export function TableFieldSample({ state, t }: { state: TableFieldVariantProps['state']; t: T }) { return <ProgramsField t={t} state={state} />; }
