import { Check } from 'lucide-react';
import { DateFieldSample } from '../FormSection/dateFieldSample';
import { useReadOnly } from '../../components/shared/readOnly';
import { useState, type ReactNode } from 'react';
import { ActivityItem } from '../../components/ActivityItem';
import { Badge } from '../../components/Badge';
import { EntityTag } from '../../components/EntityTag';
import { Select } from '../../components/Select';
import { Tab } from '../../components/Tab';
import { TableCell } from '../../components/TableCell';
import { TableHeaderCell } from '../../components/TableHeaderCell';
import { Tabs } from '../../components/Tabs';
import { TextInput } from '../../components/TextInput';
import { Textarea } from '../../components/Textarea';
import { FormSection } from '../FormSection';
import { TableField } from '../TableField';
import { ToggleSection } from '../ToggleSection';
import type { ChangeElementDialogVariantProps, ChangeElement } from './ChangeElementDialog.variants';

type T = (en: string, ar: string) => string;
const names: Record<ChangeElement, [string, string]> = { aspiration: ['Aspiration', 'التطلّع'], mission: ['Mission', 'الرسالة'], value: ['Value', 'القيمة'], pillar: ['Pillar', 'الركيزة'], goal: ['Goal', 'الهدف'], enabler: ['Enabler', 'الممكّن'], initiative: ['Initiative', 'المبادرة'], project: ['Project', 'المشروع'] };
const H = ({ children }: { children: ReactNode }) => <TableHeaderCell>{children}</TableHeaderCell>;
const Blank = ({ t }: { t: T }) => <TableHeaderCell><span className="nl-visually-hidden">{t('Actions', 'الإجراءات')}</span></TableHeaderCell>;
const status = (t: T) => <Select size="lg" label={t('Status (system-managed)', 'الحالة (يديرها النظام)')} value="draft" disabled options={[{ value: 'draft', label: t('Draft', 'مسودة') }]} />;
const multi = (t: T, label: [string, string], items: [string, string][]) => <Select size="lg" type="multi" label={t(...label)} isRequired placeholder={t('Select…', 'اختر…')} value={items.map(([v]) => v)} options={items.map(([v, l]) => ({ value: v, label: l }))} />;

function Raci({ t, level = 'department' }: { t: T; level?: 'department' | 'employee' }) {
  const rows: [string, string][] = level === 'department' ? [['Digital Office', 'المكتب الرقمي'], ['Strategy & Planning', 'الاستراتيجية والتخطيط'], ['Beneficiary Experience', 'تجربة المستفيدين']] : [['Hadi Karim', 'هادي كريم'], ['Dana Kamal', 'دانة كمال'], ['Omar Nabil', 'عمر نبيل']];
  const r = ['R', 'A', 'C', 'I'];
  return (
    <TableField title={level === 'department' ? t('RACI · department level', 'RACI، على مستوى الإدارة') : t('RACI · employee level', 'RACI، على مستوى الموظف')} count={t('3', '3')} addLabel={level === 'department' ? t('Add Department', 'إضافة إدارة') : t('Add Member', 'إضافة عضو')} columnCount={5}
      columns={<><H>{level === 'department' ? t('Department', 'الإدارة') : t('Member', 'العضو')}</H>{r.map((x) => <H key={x}>{x}</H>)}</>}>
      {rows.map(([en, a]) => <tr key={en}><TableCell text={t(en, a)} />{r.map((x) => <TableCell key={x} type="checkbox" checkboxLabel={`${x} · ${t(en, a)}`} checked={x === 'R'} />)}</tr>)}
    </TableField>
  );
}
type KpiRow = [string, string, string, string, string, string, string, string?];
/** One KPI table shape for every element (handoff §7 RecordForm): KPI · Definition · Baseline · Target · Target Year · Measurement Frequency · actions. */
function Kpis({ t, title, rows, add }: { t: T; title: [string, string]; rows: KpiRow[]; add: [string, string] }) {
  return (
    <TableField className="nl-ced-kpis" title={t(...title)} count={String(rows.length)} addLabel={t(...add)} columnCount={7}
      columns={<><H>{t('KPI', 'المؤشر')}</H><H>{t('Definition', 'التعريف')}</H><H>{t('Baseline Value', 'القيمة الأساسية')}</H><H>{t('Target Value', 'القيمة المستهدفة')}</H><H>{t('Target Year', 'سنة الاستهداف')}</H><H>{t('Measurement Frequency', 'دورية القياس')}</H><Blank t={t} /></>}>
      {rows.map(([en, a, den, dar, base, target, year, freq = 'Quarterly']) => (
        <tr key={en}>
          <TableCell type="twoLine" title={t(en, a)} />
          <TableCell text={t(den, dar)} />
          <TableCell type="input" value={base} suffix="%" fieldLabel={t(`Baseline of ${en}`, `القيمة الأساسية لـ${a}`)} />
          <TableCell type="input" value={target} suffix="%" fieldLabel={t(`Target of ${en}`, `القيمة المستهدفة لـ${a}`)} />
          <TableCell type="input" value={year} fieldLabel={t(`Target year of ${en}`, `سنة استهداف ${a}`)} />
          <TableCell type="select" value={freq} options={['Live', 'Monthly', 'Quarterly', 'Yearly'].map((f) => ({ value: f, label: t(f, { Live: 'مباشر', Monthly: 'شهري', Quarterly: 'ربع سنوي', Yearly: 'سنوي' }[f] as string) }))} fieldLabel={t(`Measurement frequency of ${en}`, `دورية قياس ${a}`)} />
          <TableCell type="actions" actions={['delete']} deleteLabel={t(`Remove ${en}`, `إزالة ${a}`)} />
        </tr>
      ))}
    </TableField>
  );
}
const kpiAdoption: KpiRow = ['Digital adoption rate', 'معدّل التبنّي الرقمي', 'Share of priority services accessed via digital channels.', 'نسبة الخدمات ذات الأولوية المقدّمة عبر القنوات الرقمية.', '34', '84', '2030'];
const kpiCsat: KpiRow = ['Service satisfaction score', 'درجة الرضا عن الخدمات', 'Average CSAT across all beneficiary touchpoints (0–100).', 'متوسط رضا المتعاملين عبر كل نقاط التواصل (0–100).', '34', '84', '2028'];

function Chips({ t, items, label }: { t: T; items: [string, string, boolean][]; label: [string, string] }) {
  const [sel, setSel] = useState(items.filter((i) => i[2]).map((i) => i[0]));
  const readOnly = useReadOnly();
  if (readOnly) return <div className="nl-change-dialog__group"><span className="nl-change-dialog__label">{t(...label)}</span><ul className="nl-change-dialog__chips nl-change-dialog__tags">{items.filter(([en]) => sel.includes(en)).map(([en, a]) => <li key={en}><Badge>{t(en, a)}</Badge></li>)}</ul></div>;
  return (
    <div className="nl-change-dialog__group" role="group" aria-label={t(...label)}>
      <span className="nl-change-dialog__label">{t(...label)}</span>
      <div className="nl-change-dialog__chips">{items.map(([en, a]) => { const on = sel.includes(en); return <Badge key={en} variant="selectable" aria-pressed={on} hasLeadingIcon={on} leadingIcon={Check} onClick={() => setSel((s) => (on ? s.filter((x) => x !== en) : [...s, en]))}>{t(en, a)}</Badge>; })}</div>
      <p className="nl-change-dialog__hint">{t('Multi-select · system predefined', 'اختيار متعدد، محدّد من النظام')}</p>
    </div>
  );
}
const types = (t: T, label: [string, string]) => <Chips t={t} label={label} items={[['Strategic', 'استراتيجي', true], ['Operational', 'تشغيلي', true], ['Internal', 'داخلي', false], ['Excellency', 'تميّز', false]]} />;

function Score({ t, manual }: { t: T; manual: boolean }) {
  const [tab, setTab] = useState(manual ? 'manual' : 'noma');
  const readOnly = useReadOnly();
  return (
    <div className="nl-change-dialog__group">
      <span className="nl-change-dialog__label">{t('Achievement Score', 'درجة الإنجاز')}</span>
      {readOnly ? <Badge>{tab === 'noma' ? t('From assessment', 'من التقييم') : t('Manual entry', 'إدخال يدوي')}</Badge> : <Tabs value={tab} onChange={setTab} variant="segmented"><Tab value="noma" label={t('From assessment', 'من التقييم')} /><Tab value="manual" label={t('Manual entry', 'إدخال يدوي')} /></Tabs>}
      {tab === 'noma' ? (
        <>
          <Select size="lg" label={t('Source', 'المصدر')} value="q2" options={[{ value: 'q2', label: t('Q2 2026 Beneficiary Survey · Apr 2026', 'استبيان المستفيدين للربع الثاني 2026، أبريل 2026') }]} />
          <div className="nl-change-dialog__pair"><TextInput size="lg" label={t('Score', 'الدرجة')} value="3.5" readOnly /><TextInput size="lg" label={t('Level', 'المستوى')} value={t('Operator', 'مشغّل')} readOnly /></div>
        </>
      ) : <div className="nl-change-dialog__pair"><TextInput size="lg" label={t('Score', 'الدرجة')} placeholder="0.0" inputMode="decimal" /><TextInput size="lg" label={t('Level', 'المستوى')} placeholder={t('e.g. Operator', 'مثال: مشغّل')} /></div>}
    </div>
  );
}

/** The fields of each element (Figma text word for word; Arabic our own). `add` shows the system status field where Figma does. */
export function elementFields(p: ChangeElementDialogVariantProps, t: T): ReactNode {
  const add = p.mode === 'add';
  const filled = p.mode !== 'add' || ['pillar', 'goal', 'initiative', 'project'].includes(p.element);
  switch (p.element) {
    case 'aspiration': return <Textarea label={t('Aspiration', 'التطلّع')} isRequired placeholder={t('e.g. Beacon of service, flame of innovation...', 'مثال: منارة للخدمة وشعلة للابتكار...')} hasHelperText helperText={t('A single inspirational statement at the top of the Strategy House.', 'عبارة ملهمة واحدة في أعلى بيت الاستراتيجية.')} defaultValue={add ? undefined : t('Beacon of service, flame of innovation', 'منارة للخدمة وشعلة للابتكار')} />;
    case 'mission': return <TextInput size="lg" label={t('Mission', 'الرسالة')} isRequired placeholder={t('e.g. Distinguished Service Journeys', 'مثال: رحلات خدمة متميزة')} defaultValue={add ? undefined : t('Distinguished Service Journeys', 'رحلات خدمة متميزة')} />;
    case 'value': return <>
      <TextInput size="lg" label={t('Value Name', 'اسم القيمة')} isRequired placeholder={t('e.g. Beneficiary Focus', 'مثال: التركيز على المستفيد')} defaultValue={add ? undefined : t('Beneficiary Focus', 'التركيز على المستفيد')} />
      <Textarea label={t('Description', 'الوصف')} placeholder={p.form === 'manualScore' ? t('Describe the value…', 'صف القيمة…') : undefined} />
      <Score t={t} manual={p.form === 'manualScore'} />
    </>;
    case 'pillar': return <>
      <FormSection number={1} title={t('Core Fields', 'الحقول الأساسية')}>
        <TextInput size="lg" label={t('Pillar Name', 'اسم الركيزة')} isRequired defaultValue={t('Digital Innovation', 'الابتكار الرقمي')} />
        <Textarea label={t('Description', 'الوصف')} defaultValue={t('Adopt frontier digital frameworks across the service value chain.', 'تبنّي أطر رقمية رائدة عبر سلسلة قيمة الخدمات.')} />
        <TextInput size="lg" label={t('Strategic Objective Statement', 'بيان الهدف الاستراتيجي')} defaultValue={t('Become the digital benchmark for public service providers by 2030.', 'أن نصبح المرجع الرقمي لمقدّمي الخدمات العامة بحلول 2030.')} />
        <Select size="lg" label={t('Priority Level', 'مستوى الأولوية')} value="high" options={[{ value: 'high', label: t('High', 'عالية') }]} />
        {status(t)}
      </FormSection>
      <FormSection number={2} title={t('Structure and Alignment', 'الهيكل والمواءمة')}>{multi(t, ['Linked Missions', 'الرسالات المرتبطة'], [['M1', 'M1 · ' + t('Distinguished Service Journeys', 'رحلات خدمة متميزة')], ['M2', 'M2']])}</FormSection>
      <FormSection number={3} title={t('Ownership and Governance', 'الملكية والحوكمة')}><Raci t={t} /></FormSection>
      <FormSection number={4} title={t('Performance', 'الأداء')}><Kpis t={t} title={['KPIs · from KPI Library', 'المؤشرات، من مكتبة المؤشرات']} add={['Add KPI', 'إضافة مؤشر']} rows={[['Digital Channel Adoption', 'تبنّي القنوات الرقمية', '% of services delivered digitally', 'نسبة الخدمات المقدّمة رقميًا', '35', '85', '2030', 'Quarterly'], ['e-Service Availability', 'جاهزية الخدمات الإلكترونية', '% uptime of digital service stack', 'نسبة تشغيل منظومة الخدمات الرقمية', '35', '85', '2028', 'Live']]} /></FormSection>
    </>;
    case 'goal': return <>
      <FormSection number={1} title={t('Core Fields', 'الحقول الأساسية')}>
        <TextInput size="lg" label={t('Goal Title', 'عنوان الهدف')} isRequired defaultValue={t('Modernize Digital Service Channels', 'تحديث قنوات الخدمات الرقمية')} />
        <Textarea label={t('Description', 'الوصف')} defaultValue={t('Migrate Organisation A’s beneficiary-facing services to a unified, cloud-native platform.', 'نقل خدمات الجهة أ الموجّهة للمستفيدين إلى منصة سحابية موحّدة.')} />
        <TextInput size="lg" label={t('Objective Statement', 'بيان الهدف')} defaultValue={t('Deliver every Organisation A service through a digital-first channel by end of 2028.', 'تقديم كل خدمات الجهة أ عبر قناة رقمية أولًا بحلول نهاية 2028.')} />
        {add && status(t)}
      </FormSection>
      <FormSection number={2} title={t('Structure and Alignment', 'الهيكل والمواءمة')}>
        {multi(t, ['Linked Pillars', 'الركائز المرتبطة'], [['P3', 'P3 · ' + t('Digital Innovation', 'الابتكار الرقمي')], ['P4', 'P4']])}
        <Select size="lg" label={t('Goal Type', 'نوع الهدف')} isRequired value="op" options={[{ value: 'op', label: t('Operational', 'تشغيلي') }]} />
      </FormSection>
      <FormSection number={3} title={t('Ownership & Governance', 'الملكية والحوكمة')}><Raci t={t} /></FormSection>
      <FormSection number={4} title={t('Performance', 'الأداء')}><Kpis t={t} title={['KPIs · inherited from linked Pillar', 'المؤشرات، موروثة من الركيزة المرتبطة']} add={['Add KPI', 'إضافة مؤشر']} rows={[kpiAdoption, kpiCsat]} /></FormSection>
      <FormSection number={5} title={t('Enablers', 'الممكّنات')}><Kpis t={t} title={['Enabler KPIs · each carries its parent Enabler', 'مؤشرات الممكّنات، يحمل كل منها ممكّنه الأم']} add={['Add Enabler KPI', 'إضافة مؤشر ممكّن']} rows={[['Employee engagement score', 'درجة ارتباط الموظفين', 'Strategic', 'استراتيجي', '34', '84', '2030'], ['Process automation coverage', 'تغطية أتمتة العمليات', 'Strategic', 'استراتيجي', '34', '84', '2030']]} /></FormSection>
    </>;
    case 'enabler': return <>
      <FormSection number={1} title={t('Core Fields', 'الحقول الأساسية')}>
        <TextInput size="lg" label={t('Enabler Name', 'اسم الممكّن')} isRequired placeholder={t('e.g. Digital Infrastructure Modernization', 'مثال: تحديث البنية التحتية الرقمية')} hasHelperText helperText={t('Provide a concise, descriptive name.', 'قدّم اسمًا موجزًا وواضحًا.')} defaultValue={filled ? t('Digital Infrastructure Modernization', 'تحديث البنية التحتية الرقمية') : undefined} />
        <Textarea label={t('Description', 'الوصف')} isRequired placeholder={t('Describe the enabler’s purpose…', 'صف غرض الممكّن…')} />
        <Select size="lg" label={t('Type', 'النوع')} isRequired placeholder={t('Select type', 'اختر النوع')} options={[]} />
      </FormSection>
      <FormSection number={2} title={t('Ownership', 'الملكية')}>
        {p.form === 'ownerFields' ? (
          <div className="nl-change-dialog__pair">
            <TextInput size="lg" label={t('Primary Owner', 'المالك الرئيسي')} isRequired /><TextInput size="lg" label={t('Co-Owner / Deputy', 'المالك المشارك / النائب')} />
            <TextInput size="lg" label={t('Department', 'الإدارة')} isRequired /><TextInput size="lg" label={t('Reporting Line', 'خط الإبلاغ')} />
          </div>
        ) : (
          <TableField title={t('Enabler Owner', 'مالك الممكّن')} addLabel={t('Add Owner', 'إضافة مالك')} columnCount={5} columns={<><H>{t('Owner', 'المالك')}</H><H>{t('Type', 'النوع')}</H><H>{t('Department', 'الإدارة')}</H><H>{t('Responsibility', 'المسؤولية')}</H><Blank t={t} /></>}>
            <tr><TableCell type="avatar" title={t('User Name', 'اسم المستخدم')} /><TableCell text={t('User', 'مستخدم')} /><TableCell text="HR" /><TableCell text={t('Lead the roadmap', 'قيادة خارطة الطريق')} /><TableCell type="actions" actions={['delete']} deleteLabel={t('Remove User Name', 'إزالة اسم المستخدم')} /></tr>
            <tr><TableCell type="avatar" title={t('Department Name', 'اسم الإدارة')} /><TableCell text={t('Department', 'إدارة')} /><TableCell text="–" /><TableCell text={t('Shared services', 'الخدمات المشتركة')} /><TableCell type="actions" actions={['delete']} deleteLabel={t('Remove Department Name', 'إزالة اسم الإدارة')} /></tr>
          </TableField>
        )}
      </FormSection>
      <FormSection number={3} title={t('Performance', 'الأداء')}><Kpis t={t} title={['Enabler KPIs · inherited from linked Goals', 'مؤشرات الممكّن، موروثة من الأهداف المرتبطة']} add={['Add KPI', 'إضافة مؤشر']} rows={[{ ...kpiAdoption }, { ...kpiCsat }].map((r) => [r[0], r[1], r[2], r[3], '34', '74', r[6], 'Monthly'] as KpiRow)} /></FormSection>
    </>;
    case 'initiative': return <>
      <FormSection number={1} title={t('Core Fields', 'الحقول الأساسية')}>
        <TextInput size="lg" label={t('Initiative Title', 'عنوان المبادرة')} isRequired defaultValue={t('Digital Service Modernization Initiative', 'مبادرة تحديث الخدمات الرقمية')} />
        <Textarea label={t('Description', 'الوصف')} defaultValue={t('Re-platform Organisation A’s beneficiary-facing digital services onto a cloud-native, omni-channel stack — replacing legacy portals with unified service journeys.', 'نقل خدمات الجهة أ الرقمية الموجّهة للمستفيدين إلى منصة سحابية متعددة القنوات بدلًا من البوابات القديمة.')} />
        {types(t, ['Initiative Type', 'نوع المبادرة'])}
        {add && status(t)}
      </FormSection>
      <FormSection number={2} title={t('Structure & Alignment', 'الهيكل والمواءمة')}>
        <div className="nl-change-dialog__group"><span className="nl-change-dialog__label">{t('Linked Pillars (auto)', 'الركائز المرتبطة (تلقائي)')}</span><ul className="nl-change-dialog__chips nl-change-dialog__tags"><li><EntityTag type="pillar" size="sm" label="P3" /> {t('Digital Innovation', 'الابتكار الرقمي')}</li><li><EntityTag type="pillar" size="sm" label="P4" /> {t('Channels & Communications', 'القنوات والاتصال')}</li></ul><p className="nl-change-dialog__hint">{t('Derived from the linked Goals.', 'مشتقة من الأهداف المرتبطة.')}</p></div>
        {multi(t, ['Linked Goals', 'الأهداف المرتبطة'], [['G3', 'G3 · ' + t('Modernize Digital Service Channels', 'تحديث قنوات الخدمات الرقمية')], ['G8', 'G8']])}
      </FormSection>
      <FormSection number={3} title={t('Execution Details', 'تفاصيل التنفيذ')}>
        <div className="nl-change-dialog__triple"><DateFieldSample t={t} label={t('Timeline Start', 'بداية الجدول الزمني')} isRequired initial={new Date(2026, 3, 1)} /><DateFieldSample t={t} label={t('Timeline End', 'نهاية الجدول الزمني')} isRequired initial={new Date(2027, 8, 30)} /><TextInput size="lg" label={t('Duration (auto)', 'المدة (تلقائي)')} value={t('18 months', '18 شهرًا')} disabled /></div>
        <div className="nl-change-dialog__triple"><Select size="lg" label={t('Effort (1–5)', 'الجهد (1–5)')} value="5" options={[{ value: '5', label: '5' }]} /><Select size="lg" label={t('Impact (1–5)', 'الأثر (1–5)')} value="4" options={[{ value: '4', label: '4' }]} /><TextInput size="lg" label={t('Prioritization (auto)', 'الأولوية (تلقائي)')} value={t('4.6 / 5 (High)', '4.6 / 5 (عالية)')} disabled hasHelperText helperText={t('Computed via Priority × Impact weighting equation.', 'تُحسب بمعادلة ترجيح الأولوية × الأثر.')} /></div>
      </FormSection>
      <FormSection number={4} title={t('Financials', 'الماليات')}><TextInput size="lg" label={t('Budget', 'الميزانية')} defaultValue="$ 4,200,000" hasHelperText helperText={t('Total Initiative budget envelope (USD).', 'إجمالي ميزانية المبادرة (بالدولار الأمريكي).')} /></FormSection>
      <FormSection number={5} title={t('Dependencies & Risks', 'الاعتماديات والمخاطر')}>
        <Textarea label={t('Dependencies', 'الاعتماديات')} defaultValue={t('• Cloud platform procurement (Vendor RFP closed Q1 2026)\n• Identity & Access Management overhaul (parallel track)', '• شراء المنصة السحابية (أُغلق طلب العروض في الربع الأول 2026)\n• تحديث إدارة الهوية والوصول (مسار موازٍ)')} />
        <Textarea label={t('Key Risks', 'المخاطر الرئيسية')} defaultValue={t('• Legacy data quality could delay migration milestones by 2–3 months\n• Talent gap in cloud-native engineering across Organisation A', '• قد تؤخّر جودة البيانات القديمة مراحل النقل 2–3 أشهر\n• فجوة مهارات في الهندسة السحابية في الجهة أ')} />
        <Textarea label={t('Mitigation Plan', 'خطة التخفيف')} defaultValue={t('• Pre-migration data cleansing sprint (Q2 2026)\n• Strategic partnership with a regional cloud engineering firm', '• دورة تنقية بيانات قبل النقل (الربع الثاني 2026)\n• شراكة استراتيجية مع شركة هندسة سحابية إقليمية')} />
      </FormSection>
      <FormSection number={6} title={t('Performance', 'الأداء')}><Kpis t={t} title={['KPIs · inherited from linked Goals', 'المؤشرات، موروثة من الأهداف المرتبطة']} add={['Add KPI', 'إضافة مؤشر']} rows={[kpiAdoption, kpiCsat].map((r) => [r[0], r[1], r[2], r[3], '34', '94', r[6]] as KpiRow)} /></FormSection>
      <FormSection number={7} title={t('Ownership & Governance', 'الملكية والحوكمة')}><Raci t={t} /></FormSection>
    </>;
    case 'project': return <>
      <FormSection number={1} title={t('Core Fields', 'الحقول الأساسية')}>
        <TextInput size="lg" label={t('Project Name', 'اسم المشروع')} isRequired defaultValue={t('Digital Service Portal v2', 'بوابة الخدمات الرقمية v2')} />
        <Textarea label={t('Description', 'الوصف')} defaultValue={t('Replace the legacy beneficiary portal with a cloud-native service portal supporting unified service journeys across web, mobile, and partner channels.', 'استبدال بوابة المستفيدين القديمة ببوابة سحابية تدعم رحلات خدمة موحّدة عبر الويب والجوال وقنوات الشركاء.')} />
        {types(t, ['Project Type', 'نوع المشروع'])}
        {add && status(t)}
      </FormSection>
      <FormSection number={2} title={t('Structure & Alignment', 'الهيكل والمواءمة')}><Select size="lg" label={t('Linked Initiative', 'المبادرة المرتبطة')} isRequired value="i2" options={[{ value: 'i2', label: 'I2 ' + t('Digital Service Modernization Initiative', 'مبادرة تحديث الخدمات الرقمية') }]} /></FormSection>
      <FormSection number={3} title={t('Scope', 'النطاق')}>
        <Textarea label={t('In Scope', 'ضمن النطاق')} defaultValue={t('Public services portal · mobile app · authentication & SSO · beneficiary identity hub · service analytics dashboards', 'بوابة الخدمات العامة، تطبيق الجوال، المصادقة والدخول الموحّد، مركز هوية المستفيد، لوحات تحليلات الخدمات')} />
        <Textarea label={t('Out of Scope', 'خارج النطاق')} defaultValue={t('Internal employee portals (separate initiative) · legacy CMS data migration (post-launch phase)', 'بوابات الموظفين الداخلية (مبادرة منفصلة)، نقل بيانات نظام إدارة المحتوى القديم (بعد الإطلاق)')} />
        <Textarea label={t('Main Activities', 'الأنشطة الرئيسية')} defaultValue={t('• Architecture review and cloud-native target state design\n• Service catalog redesign with beneficiary journey mapping\n• Identity & access management integration with national SSO\n• Phased migration of 18 priority services to the new portal', '• مراجعة البنية وتصميم الوضع المستهدف السحابي\n• إعادة تصميم دليل الخدمات مع رسم رحلة المستفيد\n• تكامل إدارة الهوية مع الدخول الوطني الموحّد\n• نقل 18 خدمة ذات أولوية إلى البوابة الجديدة على مراحل')} />
      </FormSection>
      <FormSection number={4} title={t('Deliverables', 'المخرجات')}><Textarea label={t('Key Deliverables', 'المخرجات الرئيسية')} defaultValue={t('• Unified service portal (production launch by Q3 2026)\n• Mobile app v2 with biometric authentication\n• Beneficiary analytics dashboard for the Digital Office\n• Decommissioning playbook for legacy portal sunsetting', '• بوابة خدمات موحّدة (إطلاق بحلول الربع الثالث 2026)\n• تطبيق جوال v2 بمصادقة حيوية\n• لوحة تحليلات المستفيدين لمكتب الرئيس الرقمي\n• دليل إيقاف البوابة القديمة')} /></FormSection>
      <FormSection number={5} title={t('Execution Details', 'تفاصيل التنفيذ')}>
        <div className="nl-change-dialog__triple"><DateFieldSample t={t} label={t('Timeline Start', 'بداية الجدول الزمني')} initial={new Date(2026, 3, 15)} /><DateFieldSample t={t} label={t('Timeline End', 'نهاية الجدول الزمني')} initial={new Date(2027, 2, 31)} /><TextInput size="lg" label={t('Duration (auto)', 'المدة (تلقائي)')} value={t('11.5 months', '11.5 شهرًا')} disabled /></div>
        <div className="nl-change-dialog__pair"><Select size="lg" label={t('Project Manager', 'مدير المشروع')} value="lm" options={[{ value: 'lm', label: t('Hadi Karim', 'هادي كريم') }]} /><Select size="lg" label={t('Delivery Methodology', 'منهجية التنفيذ')} value="agile" options={[{ value: 'agile', label: 'Agile' }]} /></div>
        <TableField title={t('Team Members · from staff directory', 'أعضاء الفريق، من دليل الموظفين')} addLabel={t('Add Member', 'إضافة عضو')} columnCount={4} columns={<><H>{t('Member', 'العضو')}</H><H>{t('Role', 'الدور')}</H><H>{t('Department', 'الإدارة')}</H><Blank t={t} /></>}>
          {([['Omar Nabil', 'عمر نبيل', 'omar.nabil@example.com', 'Product Manager', 'مدير المنتج', 'Digital Office', 'المكتب الرقمي'], ['Dana Kamal', 'دانة كمال', 'dana.kamal@example.com', 'Senior Engineer', 'مهندسة أولى', 'Digital Office', 'المكتب الرقمي']] as const).map(([en, a, mail, r, ra, d, da]) => <tr key={en}><TableCell type="avatar" title={t(en, a)} subtitle={mail} /><TableCell text={t(r, ra)} /><TableCell text={t(d, da)} /><TableCell type="actions" actions={['delete']} deleteLabel={t(`Remove ${en}`, `إزالة ${a}`)} /></tr>)}
        </TableField>
        <div className="nl-change-dialog__triple"><Select size="lg" label={t('Effort (1–5)', 'الجهد (1–5)')} value="5" options={[{ value: '5', label: '5' }]} /><Select size="lg" label={t('Impact (1–5)', 'الأثر (1–5)')} value="4" options={[{ value: '4', label: '4' }]} /><TextInput size="lg" label={t('Prioritization (auto)', 'الأولوية (تلقائي)')} value={t('4.7 / 5 (Critical)', '4.7 / 5 (حرجة)')} disabled /></div>
      </FormSection>
      <FormSection number={6} title={t('Financials', 'الماليات')}><TextInput size="lg" label={t('Budget', 'الميزانية')} defaultValue="$ 2,800,000" /></FormSection>
      <FormSection number={7} title={t('Risk & Issues', 'المخاطر والمشكلات')}>
        <Textarea label={t('Risks', 'المخاطر')} defaultValue={t('Legacy data quality may delay migration milestones by 2–3 months. Talent gap in cloud-native engineering.', 'قد تؤخّر جودة البيانات القديمة مراحل النقل 2–3 أشهر. فجوة مهارات في الهندسة السحابية.')} />
        <Textarea label={t('Issues', 'المشكلات')} defaultValue={t('Identity Hub vendor delivery slipped 3 weeks (resolution in progress).', 'تأخّر تسليم مورّد مركز الهوية 3 أسابيع (المعالجة جارية).')} />
      </FormSection>
      <FormSection number={8} title={t('Performance', 'الأداء')}><Kpis t={t} title={['KPIs · inherited from linked Initiative · post status updates per KPI', 'المؤشرات، موروثة من المبادرة المرتبطة، انشر تحديثات الحالة لكل مؤشر']} add={['Add KPI', 'إضافة مؤشر']} rows={[kpiAdoption, kpiCsat].map((r) => [r[0], r[1], r[2], r[3], '34', '74', r[6]] as KpiRow)} /></FormSection>
      <FormSection number={9} title={t('Enablers', 'الممكّنات')}>
        <ToggleSection checked title={t('Has Enablers', 'لديه ممكّنات')} description={t('Enabler KPIs · multi-select from related Goal Enablers', 'مؤشرات الممكّنات، اختيار متعدد من ممكّنات الأهداف المرتبطة')}>
          <Kpis t={t} title={['Enabler KPIs', 'مؤشرات الممكّنات']} add={['Add Enabler KPI', 'إضافة مؤشر ممكّن']} rows={[['Employee engagement score', 'درجة ارتباط الموظفين', 'Strategic', 'استراتيجي', '34', '84', '2030'], ['Process automation coverage', 'تغطية أتمتة العمليات', 'Strategic', 'استراتيجي', '34', '84', '2030']]} />
        </ToggleSection>
      </FormSection>
      <FormSection number={10} title={t('Ownership & Governance', 'الملكية والحوكمة')}><Raci t={t} level="employee" /></FormSection>
    </>;
  }
}

/** Dialog title per mode and form (Figma copy). */
export function dialogTitle(p: ChangeElementDialogVariantProps, t: T): string {
  const [en, a] = names[p.element];
  if (p.form === 'manualScore') return t(`${p.mode === 'add' ? 'Add' : 'Edit'} · Value · Manual entry`, `${p.mode === 'add' ? 'إضافة' : 'تعديل'}، القيمة، إدخال يدوي`);
  if (p.form === 'ownerFields') return t(`${p.mode === 'add' ? 'Add' : 'Edit'} · Enabler · Primary Owner / Co-Owner`, `${p.mode === 'add' ? 'إضافة' : 'تعديل'}، الممكّن، المالك الرئيسي / المالك المشارك`);
  switch (p.mode) {
    case 'add': return t(`Add · ${en} strategy element`, `إضافة، عنصر الاستراتيجية: ${a}`);
    case 'edit': return t(`Edit · ${en} strategy element`, `تعديل، عنصر الاستراتيجية: ${a}`);
    case 'revise': return t(`Revise & respond · ${en}`, `المراجعة والرد، ${a}`);
    default: return t(`Published details · ${en}`, `تفاصيل منشورة، ${a}`);
  }
}
export const reviewerRequest = (t: T) => <ul className="nl-change-dialog__request"><ActivityItem type="comment" meta={t('Reviewer’s request', 'طلب المراجع')}>{t('Clarify the proposed change and explain how it supports the strategy.', 'وضّح التغيير المقترح واشرح كيف يدعم الاستراتيجية.')}</ActivityItem></ul>;
