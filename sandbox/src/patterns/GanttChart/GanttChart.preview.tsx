import { useState } from 'react';
import { Badge } from '../../components/Badge';
import { GanttRow } from '../GanttRow';
import { GanttChart, GanttLegend, type EditionLane } from './GanttChart';
import type { GanttChartVariantProps } from './GanttChart.variants';

type T = (en: string, ar: string) => string;
/** Months from Oct 2025 (0) to Feb 2028 (28): the editions track. */
const m = (y: number, mo: number) => ((y - 2025) * 12 + mo - 10) / 28;
/** Months from Jan 2023 (0) to Dec 2027 (60): the roadmap track. */
const r = (y: number, mo: number) => ((y - 2023) * 12 + mo - 1) / 60;

/** Figma samples, word for word (Arabic from Figma's RTL variants; all numbers Latin (Mustafa #23), codes with U+200F). */
export function GanttChartSample({ layout, t }: { layout: GanttChartVariantProps['layout']; live?: boolean; t: T }) {
  const [open, setOpen] = useState(true);
  if (layout === 'roadmap') {
    const q = [t('Q1', 'ر1'), t('Q2', 'ر2'), t('Q3', 'ر3'), t('Q4', 'ر4')];
    return (
      <GanttChart layout="roadmap" label={t('Initiatives roadmap', 'خارطة المبادرات')} labelHeader={t('Initiative · project', 'المبادرة، المشروع')} progressHeader={t('Progress', 'الإنجاز')}
        years={['2023', '2024', '2025', '2026', '2027'].map((y) => ({ label: t(y, y.replace(/\d/g, (d) => '0123456789'[+d])), quarters: q }))}
        today={{ at: r(2026, 11.7), label: t('Today · Nov 22, 2026', 'اليوم، 22 نوفمبر 2026') }}>
        <GanttRow status="error" isExpanded={open} onToggle={() => setOpen(!open)} title={t('Mobile Service Adoption', 'تبنّي خدمات الجوال')} caption={t('Initiative · Apr 2024 – Sep 2026', 'مبادرة، أبريل 2024 – سبتمبر 2026')} progress={41} start={r(2024, 4)} end={r(2026, 10)} />
        {open && <GanttRow rowType="project" status="error" title={t('Mobile Case Status Notifications', 'إشعارات حالة الطلب عبر الجوال')} caption={t('Project · Jan 2025 – Sep 2026', 'مشروع، يناير 2025 – سبتمبر 2026')} progress={38} start={r(2025, 1)} end={r(2026, 10)} />}
        {open && <GanttRow rowType="project" status="warning" title={t('Customer Self-Service Adoption', 'تبنّي الخدمة الذاتية للمتعاملين')} caption={t('Project · Jul 2024 – Mar 2027', 'مشروع، يوليو 2024 – مارس 2027')} progress={61} start={r(2024, 7)} end={r(2027, 4)} />}
        <GanttRow status="warning" title={t('Mobile Customer Research', 'أبحاث متعاملي الجوال')} caption={t('Initiative · Jan 2024 – Dec 2026 · 2 projects', 'مبادرة، يناير 2024 – ديسمبر 2026، مشروعان')} progress={45} start={r(2024, 1)} end={r(2027, 1)} />
        <GanttRow status="warning" title={t('Responsible Investment and Sustainability', 'الاستثمار المسؤول والاستدامة')} caption={t('Initiative · Oct 2023 – Dec 2026 · 2 projects', 'مبادرة، أكتوبر 2023 – ديسمبر 2026، مشروعان')} progress={51} start={r(2023, 10)} end={r(2027, 1)} />
      </GanttChart>
    );
  }
  const cut = [m(2026, 4), m(2026, 7), m(2026, 10)];
  const st = (s: string, sa: string, tone: 'success' | 'warning' | 'error' | 'neutral') => <Badge variant="outline" tone={tone}>{t(s, sa)}</Badge>;
  const perf = (v: string, tone: 'success' | 'warning' | 'error') => <Badge tone={tone}>{v}</Badge>;
  const lanes: EditionLane[] = [
    { isGoal: true, title: t('G-02 Raise customer satisfaction to 80', '\u200FG-02 رفع رضا المتعاملين إلى 80'), badges: <>{st('Now · In progress', 'الآن، قيد التنفيذ', 'success')}{perf('78%', 'warning')}</>, segments: [{ from: m(2026, 1), to: m(2026, 11.7), status: 'info' }], cutoffs: ['info', 'info', 'info'], plannedEnd: { at: m(2027, 12.9), label: t('planned end 31 Dec 2027', 'النهاية المخطّطة 31 ديسمبر 2027') }, statusText: t('In progress', 'قيد التنفيذ'), performance: '78%' },
    { title: t('P-01 Digital service portal', '\u200FP-01 بوابة الخدمات الرقمية'), badges: <>{st('Now · Delayed', 'الآن، متأخر', 'error')}{perf('68%', 'error')}</>, segments: [{ from: m(2025, 10), to: m(2026, 4), status: 'success' }, { from: m(2026, 4), to: m(2026, 7), status: 'warning' }, { from: m(2026, 7), to: m(2026, 11.7), status: 'error' }], cutoffs: ['success', 'warning', 'error'], plannedEnd: { at: m(2026, 10), label: t('overdue · planned end 30 Sep 2026', 'متجاوز الموعد، النهاية المخطّطة 30 سبتمبر 2026') }, statusText: t('Delayed', 'متأخر'), performance: '68%' },
    { title: t('P-02 Customer journey redesign', '\u200FP-02 إعادة تصميم رحلة المتعامل'), badges: <>{st('Now · At risk', 'الآن، معرّض للخطر', 'warning')}{perf('81%', 'warning')}</>, segments: [{ from: m(2026, 1), to: m(2026, 7), status: 'success' }, { from: m(2026, 7), to: m(2026, 11.7), status: 'warning' }], cutoffs: ['success', 'success', 'warning'], plannedEnd: { at: m(2027, 1), label: t('planned end 31 Dec 2026', 'النهاية المخطّطة 31 ديسمبر 2026') }, statusText: t('At risk', 'معرّض للخطر'), performance: '81%' },
    { title: t('P-04 Contact centre consolidation', '\u200FP-04 توحيد مراكز الاتصال'), badges: <>{st('Now · At risk', 'الآن، معرّض للخطر', 'warning')}{perf('76%', 'warning')}</>, segments: [{ from: m(2026, 1), to: m(2026, 4), status: 'success' }, { from: m(2026, 4), to: m(2026, 7), status: 'warning' }, { from: m(2026, 7), to: m(2026, 10.5), status: 'onHold' }, { from: m(2026, 10.5), to: m(2026, 11.7), status: 'warning' }], cutoffs: ['success', 'warning', 'onHold'], plannedEnd: { at: m(2027, 2), label: t('planned end 31 Jan 2027', 'النهاية المخطّطة 31 يناير 2027') }, statusText: t('At risk', 'معرّض للخطر'), performance: '76%' },
    { title: t('P-10 Branch queue system upgrade', '\u200FP-10 ترقية نظام الانتظار في الفروع'), badges: st('Canceled', 'ملغى', 'neutral'), segments: [{ from: m(2026, 1), to: m(2026, 7.3), status: 'canceled' }], cutoffs: ['success', 'canceled', 'canceled'], plannedEnd: undefined, statusText: t('Canceled 10 Jul 2026', 'أُلغي في 10 يوليو 2026') },
    { title: t('P-06 Smart complaints handling', '\u200FP-06 المعالجة الذكية للشكاوى'), badges: <>{st('Now · On track', 'الآن، على المسار', 'success')}{perf('92%', 'success')}</>, segments: [{ from: m(2026, 4), to: m(2026, 11.7), status: 'success' }], cutoffs: ['notStarted', 'success', 'success'], plannedEnd: { at: m(2027, 5.5), label: t('planned end 15 May 2027', 'النهاية المخطّطة 15 مايو 2027') }, statusText: t('On track', 'على المسار'), performance: '92%' },
  ];
  return (
    <GanttChart layout="editions" label={t('Goal G-02 and its projects over the editions', 'الهدف G-02 ومشاريعه عبر الإصدارات')}
      editionsLabel={t('Editions', 'الإصدارات')} editionType={t('Quarterly', 'ربع سنوي')}
      cutoffs={[['Q1', 'ر1'], ['Q2', 'ر2'], ['Q3', 'ر3']].map(([en, ar], i) => ({ at: cut[i], label: t(en, ar), openLabel: t(`Open ${en} 2026 edition`, `فتح إصدار ${ar} 2026`) }))}
      axisLabel={t('Goal / project · now', 'الهدف / المشروع، الآن')}
      ticks={[[m(2025, 11.5), 'Q4', 'ر4'], [m(2026, 2.5), 'Q1 2026', 'ر1 2026'], [m(2026, 5.5), 'Q2', 'ر2'], [m(2026, 8.5), 'Q3', 'ر3'], [m(2026, 11.5), 'Q4', 'ر4'], [m(2027, 2.5), 'Q1 2027', 'ر1 2027'], [m(2027, 5.5), 'Q2', 'ر2'], [m(2027, 8.5), 'Q3', 'ر3'], [m(2027, 11.5), 'Q4', 'ر4']].map(([at, en, ar]) => ({ at: at as number, label: t(en as string, ar as string) }))}
      currentPeriod={{ from: m(2026, 10), to: m(2027, 1) }}
      today={{ at: m(2026, 11.7), label: t('Today', 'اليوم') }}
      strategyEnd={{ at: m(2027, 12.97), label: t('Strategy ends 31 Dec 2027', 'تنتهي الاستراتيجية 31 ديسمبر 2027') }}
      lanes={lanes}
      headers={{ item: t('Goal or project', 'الهدف أو المشروع'), status: t('Status now', 'الحالة الآن'), performance: t('Performance', 'الأداء'), plannedEnd: t('Planned end', 'النهاية المخطّطة') }}
      legend={<GanttLegend groups={[
        { title: t('Goals', 'الأهداف'), items: [{ swatch: 'notStarted', label: t('Not started', 'لم يبدأ') }, { swatch: 'info', label: t('In progress', 'قيد التنفيذ') }, { swatch: 'end', label: t('Ended', 'انتهى') }] },
        { title: t('Projects', 'المشاريع'), items: [{ swatch: 'notStarted', label: t('Not started', 'لم يبدأ') }, { swatch: 'success', label: t('On track', 'على المسار') }, { swatch: 'warning', label: t('At risk', 'معرّض للخطر') }, { swatch: 'error', label: t('Delayed', 'متأخر') }, { swatch: 'onHold', label: t('On hold', 'معلّق') }, { swatch: 'completed', label: t('Completed', 'مكتمل') }, { swatch: 'canceled', label: t('Canceled', 'ملغى') }] },
        { title: t('Performance', 'الأداء'), items: [{ badge: <Badge tone="success">90%+</Badge>, label: t('Good', 'جيد') }, { badge: <Badge tone="warning">70–89%</Badge>, label: t('Needs attention', 'يحتاج إلى متابعة') }, { badge: <Badge tone="error">{t('Below 70%', 'أقل من \u200E70%\u200E')}</Badge>, label: t('Poor', 'ضعيف') }] },
        { title: t('Marks', 'العلامات'), items: [{ swatch: 'planned', label: t('Planned, from today to the end date', 'مخطّط، من اليوم حتى تاريخ الانتهاء') }, { swatch: 'cutoff', label: t('Edition cut-off: select to read its analysis', 'إقفال الإصدار: اختره لقراءة تحليله') }] },
      ]} />}
    />
  );
}
