import { CircleCheck, Copy, Eye, EllipsisVertical, FileText, Timer, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Badge } from '../components/Badge';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { IconButton } from '../components/IconButton';
import { Menu } from '../components/Menu';
import { PageHeader } from '../components/PageHeader';
import { Pagination } from '../components/Pagination';
import { Select } from '../components/Select';
import { SidebarSample } from '../components/Sidebar/Sidebar.preview';
import { StatCard } from '../components/StatCard';
import { TableCell } from '../components/TableCell';
import { TableHeaderCell } from '../components/TableHeaderCell';
import { TopBar } from '../components/TopBar';
import { AppShell } from '../patterns/AppShell';
import { DataPanel } from '../patterns/DataPanel';
import { FilterBar } from '../patterns/FilterBar';
import { StatRow } from '../patterns/StatRow';
import './AssessmentHistory.css';

/**
 * Assessment History — ListTemplate `case=history` (Figma 760:3 LTR, 771:4611 RTL), built only from our parts.
 * Copy from Figma (handoff §7: as Insights, lowercase stat labels kept). A sandbox screen, not product code.
 */
type Status = 'completed' | 'inProgress' | 'draft' | 'cancelled';
type Row = { en: string; ar: string; status: Status; score?: string; start?: [string, string]; end?: [string, string]; done?: number };

const D = '10 / 10 / 2026';
const DAR = '١٠ / ١٠ / ٢٠٢٦';
const rows: Row[] = [
  { en: 'Q2 2026 Organizational Assessment', ar: 'التقييم المؤسسي للربع الثاني ٢٠٢٦', status: 'completed', score: '3.5', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['12:14 AM', '١٢:١٤ ص'], done: 76 },
  { en: 'Q1 2026 Leadership Assessment', ar: 'تقييم القيادة للربع الأول ٢٠٢٦', status: 'completed', score: '4.2', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 49 },
  { en: 'Technology & Innovation Deep Dive', ar: 'تحليل معمّق للتقنية والابتكار', status: 'inProgress', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 27 },
  { en: 'Q4 2025 Annual Assessment', ar: 'التقييم السنوي للربع الرابع ٢٠٢٥', status: 'completed', score: '3.7', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 86 },
  { en: 'Customer Experience Focus Group', ar: 'مجموعة تركيز تجربة العملاء', status: 'completed', score: '3.8', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 50 },
  { en: 'Operations Efficiency Review', ar: 'مراجعة كفاءة العمليات', status: 'draft', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 71 },
  { en: 'Technology & Innovation Deep Dive', ar: 'تحليل معمّق للتقنية والابتكار', status: 'inProgress', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 69 },
  { en: 'Q4 2025 Annual Assessment', ar: 'التقييم السنوي للربع الرابع ٢٠٢٥', status: 'completed', score: '3.7', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 21 },
  { en: 'Customer Experience Focus Group', ar: 'مجموعة تركيز تجربة العملاء', status: 'cancelled' },
  { en: 'Operations Efficiency Review', ar: 'مراجعة كفاءة العمليات', status: 'draft', start: ['10:34 AM', '١٠:٣٤ ص'], end: ['10:34 AM', '١٠:٣٤ ص'], done: 44 },
];

const statusBadge = { completed: ['success', 'Completed', 'مكتمل'], inProgress: ['info', 'In Progress', 'قيد التنفيذ'], draft: ['neutral', 'Draft', 'مسودة'], cancelled: ['error', 'Cancelled', 'ملغى'] } as const;

/** Row actions: an IconButton that opens an action Menu (View · Delete); Esc / choice / outside click close it and focus returns. */
function RowMenu({ name, t, onDelete }: { name: string; t: (en: string, ar: string) => string; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLSpanElement>(null);
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) box.current?.querySelector<HTMLButtonElement>('button')?.focus();
  };
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);
  return (
    <span ref={box} className="nl-row-menu">
      <IconButton variant="brandSubtle" size="sm" icon={EllipsisVertical} aria-label={t(`Actions for ${name}`, `إجراءات ${name}`)} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)} />
      {open && (
        <span className="nl-row-menu__popover">
          <Menu
            selection="none"
            aria-label={t(`Actions for ${name}`, `إجراءات ${name}`)}
            items={[
              { value: 'view', label: t('View', 'عرض'), hasLeadingIcon: true, leadingIcon: Eye },
              { value: 'delete', label: t('Delete', 'حذف'), hasLeadingIcon: true, leadingIcon: Trash2, type: 'error' },
            ]}
            onSelect={(v) => v === 'delete' && onDelete()}
            onClose={() => close()}
          />
        </span>
      )}
    </span>
  );
}

export function AssessmentHistory({ isRtl }: { isRtl: boolean }) {
  const t = (en: string, ar: string) => (isRtl ? ar : en);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const [range, setRange] = useState('all');
  const [sort, setSort] = useState('name');
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState<string | null>(null);
  const shown = useMemo(() => rows.filter((r) => (status === 'all' || r.status === status) && t(r.en, r.ar).toLowerCase().includes(query.toLowerCase())), [query, status, isRtl]);
  const count = shown.length;
  return (
    <div className="nl-screen">
      <AppShell
        sidebar={<SidebarSample p={{ product: 'insights', isCollapsed: false }} t={t} selected="History" />}
        topBar={<TopBar title={t('Admin Dashboard', 'لوحة تحكم المسؤول')} subtitle={t('Assessment Management System', 'نظام إدارة التقييمات')} user={{ name: t('Ahmed Hassan', 'أحمد حسن'), role: t('Admin', 'مسؤول'), initials: t('AH', 'أح') }} />}
      >
        <PageHeader title={t('Assessment History', 'سجل التقييمات')} description={t('Historical assessment executions and results', 'عمليات التقييم السابقة ونتائجها')} />
        {/* Stat values stay Western digits in RTL (handoff §7 Result / Library, §9). */}
        <StatRow aria-label={t('Summary', 'ملخص')}>
          <StatCard title={t('Total Assessments', 'إجمالي التقييمات')} value="14" icon={Copy} />
          <StatCard title={t('scheduled assessment', 'تقييم مجدول')} value="3" icon={FileText} />
          <StatCard title={t('in progress', 'قيد التنفيذ')} value="8" icon={Timer} />
          <StatCard title={t('Completed', 'مكتمل')} value="11" icon={CircleCheck} iconTone="success" />
        </StatRow>
        <FilterBar
          layout="labelled"
          label={t('Filter assessments', 'تصفية التقييمات')}
          search={{ label: t('Search', 'بحث'), placeholder: t('Enter Text', 'أدخل نصاً'), value: query, onChange: setQuery }}
          onReset={() => { setQuery(''); setStatus('all'); setRange('all'); setSort('name'); }}
        >
          <Select size="lg" label={t('Date Range', 'النطاق الزمني')} value={range} onChange={(v) => setRange(String(v))} options={[{ value: 'all', label: t('All Time', 'كل الأوقات') }, { value: '30', label: t('Last 30 days', 'آخر ٣٠ يوماً') }, { value: 'year', label: t('This year', 'هذا العام') }]} />
          <Select size="lg" label={t('Sort By', 'ترتيب حسب')} value={sort} onChange={(v) => setSort(String(v))} options={[{ value: 'name', label: t('Assessment Name', 'اسم التقييم') }, { value: 'start', label: t('Start date', 'تاريخ البدء') }]} />
          <Select size="lg" label={t('Status', 'الحالة')} value={status} onChange={(v) => setStatus(String(v))} options={[{ value: 'all', label: t('All Status', 'جميع الحالات') }, ...(['completed', 'inProgress', 'draft', 'cancelled'] as const).map((s) => ({ value: s, label: t(statusBadge[s][1], statusBadge[s][2]) }))]} />
        </FilterBar>
        <DataPanel aria-label={t('Assessment history', 'سجل التقييمات')} resultCount={t(`${count} assessments`, `${count.toLocaleString('ar-EG')} تقييمات`)} pagination={<Pagination page={page} pageCount={12} onPageChange={setPage} />}>
          <table>
            <caption className="nl-visually-hidden">{t('Assessment history', 'سجل التقييمات')}</caption>
            <thead>
              <tr>
                <TableHeaderCell className="nl-history__name">{t('Assessment Name', 'اسم التقييم')}</TableHeaderCell>
                <TableHeaderCell>{t('Status', 'الحالة')}</TableHeaderCell>
                <TableHeaderCell>{t('Overall Score', 'الدرجة الكلية')}</TableHeaderCell>
                <TableHeaderCell>{t('Start date', 'تاريخ البدء')}</TableHeaderCell>
                <TableHeaderCell>{t('End date', 'تاريخ الانتهاء')}</TableHeaderCell>
                <TableHeaderCell>{t('completion percentage', 'نسبة الإنجاز')}</TableHeaderCell>
                <TableHeaderCell>{t('Actions', 'الإجراءات')}</TableHeaderCell>
              </tr>
            </thead>
            <tbody>
              {shown.map((r, i) => {
                const name = t(r.en, r.ar);
                const [tone, en, ar] = statusBadge[r.status];
                return (
                  <tr key={i}>
                    <TableCell text={name} />
                    <TableCell className="nl-history__nowrap" type="badge" badge={<Badge tone={tone}>{t(en, ar)}</Badge>} />
                    {r.score ? <TableCell type="score" score={r.score} scoreMax={t('out of 5.0', 'من 5.0')} /> : <TableCell text={r.status === 'cancelled' ? '–' : ''} />}
                    {r.start ? <TableCell className="nl-history__nowrap" type="twoLine" title={t(D, DAR)} subtitle={t(...r.start)} /> : <TableCell text="–" />}
                    {r.end ? <TableCell className="nl-history__nowrap" type="twoLine" title={t(D, DAR)} subtitle={t(...r.end)} /> : <TableCell text="–" />}
                    {r.done != null ? <TableCell className="nl-history__progress" type="progress" progress={r.done} fieldLabel={t(`${name} completion`, `نسبة إنجاز ${name}`)} /> : <TableCell text="–" />}
                    <TableCell type="button"><RowMenu name={name} t={t} onDelete={() => setToDelete(name)} /></TableCell>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </DataPanel>
      </AppShell>
      <ConfirmDialog
        open={toDelete != null}
        tone="error"
        icon={Trash2}
        title={t('Delete assessment', 'حذف التقييم')}
        message={t(`Delete "${toDelete ?? ''}"? This can't be undone.`, `حذف "${toDelete ?? ''}"؟ لا يمكن التراجع عن ذلك.`)}
        cancelLabel={t('Cancel', 'إلغاء')}
        confirmLabel={t('Delete', 'حذف')}
        onCancel={() => setToDelete(null)}
        onConfirm={() => setToDelete(null)}
      />
    </div>
  );
}
