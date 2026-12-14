import { useState } from 'react';
import { Select } from '../../components/Select';
import { LibraryItem } from '../LibraryItem';
import { Entry, pillars } from '../LibraryItem/LibraryItem.preview';
import { LibraryGroup, LibraryPicker } from './LibraryPicker';
import type { LibraryPickerVariantProps } from './LibraryPicker.variants';

type T = (en: string, ar: string) => string;
/** Figma samples, word for word in English; Arabic our own (Figma's RTL text sits in slots). Numbers Latin (Mustafa #23); KPI indexes and codes Latin. */
export function LibraryPickerSample({ state, t }: { state: LibraryPickerVariantProps['state']; live?: boolean; t: T }) {
  const [sel, setSel] = useState<string[]>(state === 'results' ? ['Security', 'Operations'] : state === 'grouped' ? ['1.1', '2.1'] : []);
  const flip = (k: string) => (v: boolean) => setSel((s) => (v ? [...s, k] : s.filter((x) => x !== k)));
  const common = { open: true, inline: true, onClose: () => {}, cancelLabel: t('Cancel', 'إلغاء') };
  if (state === 'grouped') {
    const kpi = (code: string, en: string, ar: string, den: string, dar: string, meta: [string, string]) => (
      <LibraryItem key={code} isSelected={sel.includes(code)} onSelectedChange={flip(code)} title={<>{t(en, ar)} <span className="nl-library-picker__code">{code}</span></>} description={t(den, dar)} meta={t(...meta)} />
    );
    return (
      <LibraryPicker {...common} title={t('Add KPI', 'إضافة مؤشر أداء')} search={{ label: t('Search KPIs', 'ابحث في المؤشرات'), placeholder: t('Search KPI name, index or definition…', 'ابحث باسم المؤشر أو رقمه أو تعريفه…') }}
        filters={<><Select hasLabel={false} aria-label={t('Goal', 'الهدف')} value="all" options={[{ value: 'all', label: t('All Goals', 'كل الأهداف') }]} /><Select hasLabel={false} aria-label={t('Type', 'النوع')} value="all" options={[{ value: 'all', label: t('All types', 'كل الأنواع') }]} /></>}
        status={t(`Showing 4 of 4 · ${sel.length} selected`, `عرض 4 من 4، ${'0123456789'[sel.length]} محدّد`)}
        addLabel={t(`Add ${sel.length} KPIs`, `إضافة ${'0123456789'[sel.length]} مؤشرات`)} addDisabled={!sel.length}>
        <LibraryGroup code="G3" title={t('Modernize Digital Service Channels', 'تحديث قنوات الخدمات الرقمية')} count={t('· 3 KPIs', '، 3 مؤشرات')}>
          {kpi('1.1', 'Digital adoption rate', 'معدّل التبنّي الرقمي', 'Share of priority services accessed via digital channels.', 'نسبة الخدمات ذات الأولوية المقدّمة عبر القنوات الرقمية.', ['Corporate-Level · Strategic · Percentage', 'مستوى المؤسسة، استراتيجي، نسبة مئوية'])}
          {kpi('1.2', 'Digital channel availability', 'جاهزية القنوات الرقمية', '% uptime of the digital service stack.', 'نسبة تشغيل منظومة الخدمات الرقمية.', ['Corporate-Level · Strategic · Percentage', 'مستوى المؤسسة، استراتيجي، نسبة مئوية'])}
          {kpi('1.3', 'Service satisfaction score', 'درجة الرضا عن الخدمات', 'Average CSAT across all beneficiary touchpoints (0–100).', 'متوسط رضا المتعاملين عبر كل نقاط التواصل (0–100).', ['Corporate-Level · Strategic · Number', 'مستوى المؤسسة، استراتيجي، رقم'])}
        </LibraryGroup>
        <LibraryGroup code="G8" title={t('Deploy Predictive Analytics Platform', 'إطلاق منصة التحليلات التنبؤية')} count={t('· 1 KPI', '، مؤشر واحد')}>
          {kpi('2.1', 'Service delivery time', 'زمن تقديم الخدمة', 'Average days to deliver priority services.', 'متوسط الأيام لتقديم الخدمات ذات الأولوية.', ['Operational · Operational · Number', 'تشغيلي، تشغيلي، رقم'])}
        </LibraryGroup>
      </LibraryPicker>
    );
  }
  if (state === 'checklist') {
    const deps: [string, string][] = [['Audit & Compliance', 'التدقيق والامتثال'], ['Beneficiary Experience', 'تجربة المستفيدين'], ['Communications', 'الاتصال'], ['Cybersecurity Office', 'مكتب الأمن السيبراني'], ['Finance', 'المالية'], ['HR Department', 'إدارة الموارد البشرية']];
    return (
      <LibraryPicker {...common} title={t('Add Departments', 'إضافة إدارات')} description={t("Add departments to this Pillar's RACI matrix.", 'أضف إدارات إلى مصفوفة RACI لهذه الركيزة.')}
        search={{ label: t('Search departments', 'ابحث في الإدارات'), placeholder: t('Search department name…', 'ابحث باسم الإدارة…') }}
        status={t(`Showing 12 of 12 · ${sel.length} selected`, `عرض 12 من 12، ${'0123456789'[sel.length]} محدّد`)}
        addLabel={t(`Add ${sel.length} Departments`, `إضافة ${'0123456789'[sel.length]} إدارات`)} addDisabled={!sel.length}>
        <ul>{deps.map(([en, ar]) => <LibraryItem key={en} layout="compact" isSelected={sel.includes(en)} onSelectedChange={flip(en)} title={t(en, ar)} meta={t('Created By: PlanA Agency', 'أنشئ بواسطة: PlanA Agency')} />)}</ul>
      </LibraryPicker>
    );
  }
  const empty = state === 'noResults';
  return (
    <LibraryPicker {...common} title={t('Add From Pillar Library', 'إضافة من مكتبة الركائز')}
      search={{ label: t('Search pillars', 'ابحث في الركائز'), placeholder: t('Search pillars…', 'ابحث في الركائز…'), value: empty ? t('Finance', 'المالية') : undefined }}
      isEmpty={empty} emptyTitle={t('No pillars found', 'لم يُعثر على ركائز')}
      addLabel={t(`Add Selected (${sel.length})`, `إضافة المحدّد (${'0123456789'[sel.length]})`)} addDisabled={!sel.length}>
      <ul>{pillars.map((e) => <Entry key={e.en} e={e} t={t} selected={sel.includes(e.en)} onChange={flip(e.en)} />)}</ul>
    </LibraryPicker>
  );
}
