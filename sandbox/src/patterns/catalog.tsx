import { QuestionItem } from './QuestionItem';
import { GroupedListGroupSample } from './GroupedListGroup/GroupedListGroup.preview';
import { figmaVariants as groupedListGroupVariants } from './GroupedListGroup/GroupedListGroup.variants';
import { GroupedListSample } from './GroupedList/GroupedList.preview';
import { FilterBarSample } from './FilterBar/FilterBar.preview';
import { figmaVariants as filterBarVariants } from './FilterBar/FilterBar.variants';
import { DataPanelSample } from './DataPanel/DataPanel.preview';
import { figmaVariants as dataPanelVariants } from './DataPanel/DataPanel.variants';
import { CardGridSample } from './CardGrid/CardGrid.preview';
import { figmaVariants as cardGridVariants } from './CardGrid/CardGrid.variants';
import { LevelItem } from './LevelItem';
import { figmaVariants as levelItemVariants } from './LevelItem/LevelItem.variants';
import { LibraryCardSample } from './LibraryCard/LibraryCard.preview';
import { figmaVariants as libraryCardVariants } from './LibraryCard/LibraryCard.variants';
import { SummaryPanelSample } from './SummaryPanel/SummaryPanel.preview';
import { figmaVariants as summaryPanelVariants } from './SummaryPanel/SummaryPanel.variants';
import { StatRowSample } from './StatRow/StatRow.preview';
import { figmaVariants as statRowVariants } from './StatRow/StatRow.variants';
import type { ReactNode } from 'react';
import { BulletItem } from '../components/BulletItem';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { PageHeader } from '../components/PageHeader';
import { SidebarSample } from '../components/Sidebar/Sidebar.preview';
import { TextInput } from '../components/TextInput';
import { TopBar } from '../components/TopBar';
import { VariantMatrix } from '../components/shared/VariantMatrix';
import { AppShell } from './AppShell';
import { AuthHero } from './AuthHero';
import { figmaVariants as authHeroVariants } from './AuthHero/AuthHero.variants';
import { AuthLayout } from './AuthLayout';
import { DetailItem } from './DetailItem';
import { DetailItemSample } from './DetailItem/DetailItem.preview';
import { figmaVariants as detailItemVariants } from './DetailItem/DetailItem.variants';
import { DetailSection } from './DetailSection';
import { figmaVariants as detailSectionVariants } from './DetailSection/DetailSection.variants';
import { FeedbackNote } from './FeedbackNote';
import { KpiCard } from './KpiCard';
import { figmaVariants as kpiCardVariants } from './KpiCard/KpiCard.variants';
import { ListCard } from './ListCard';
import { figmaVariants as listCardVariants } from './ListCard/ListCard.variants';
import { Panel } from './Panel';
import { figmaVariants as panelVariants } from './Panel/Panel.variants';
import { SplitLayout } from './SplitLayout';
import { figmaVariants as splitLayoutVariants } from './SplitLayout/SplitLayout.variants';
import { TipCard } from './TipCard';

const t = (en: string, ar: string) => (document.documentElement.dir === 'rtl' ? ar : en);
const w = (v: string) => ({ inlineSize: `var(${v})`, maxInlineSize: '100%' });
const hero = (tone: 'brand' | 'secondary') => <AuthHero tone={tone} headline={t('A Unified Hub for Smarter Strategic Assessments', 'منصة موحّدة لتقييمات استراتيجية أذكى')} description={t('Nulyne Assessment empowers you to plan, run and analyse assessments in one place.', 'يمكّنك نولاين للتقييم من التخطيط للتقييمات وتنفيذها وتحليلها في مكان واحد.')} />;

/** Pattern previews for the sandbox Patterns page: key = Figma set name (docs/figma/pattern-sets.txt). */
export const patternCatalog: Record<string, () => ReactNode> = {
  AppShell: () => (
    <div style={{ blockSize: 'var(--sandbox-screen-height)', overflow: 'hidden', border: 'var(--nl-border-width-default) solid var(--nl-border-subtle)' }}>
      <AppShell sidebar={<SidebarSample p={{ product: 'insights', isCollapsed: false }} t={t} />} topBar={<TopBar title={t('Admin Dashboard', 'لوحة تحكم المسؤول')} subtitle={t('Assessment Management System', 'نظام إدارة التقييمات')} user={{ name: t('Ahmed Hassan', 'أحمد حسن'), role: t('Admin', 'مسؤول') }} />}>
        <PageHeader title={t('Assessment Models Library', 'مكتبة نماذج التقييم')} />
        <Panel title={t('Section title', 'عنوان القسم')}><p style={{ margin: 0 }}>{t('Content slot', 'محتوى القسم')}</p></Panel>
      </AppShell>
    </div>
  ),
  SplitLayout: () => <VariantMatrix variants={splitLayoutVariants} render={(p) => <div style={w('--sandbox-content-width')}><SplitLayout split={p.split} start={<Panel density="comfortable" title={t('Start pane', 'الجزء الأول')} />} end={<Panel density="comfortable" title={t('End pane', 'الجزء الثاني')} />} /></div>} />,
  AuthHero: () => <VariantMatrix variants={authHeroVariants} render={(p) => <div style={w('--sandbox-panel-preview-width')}>{hero(p.tone)}</div>} />,
  AuthLayout: () => (
    <AuthLayout hero={hero('brand')}>
      <h1 style={{ margin: '0 0 var(--nl-space-lg)' }}>{t('Welcome Back', 'مرحباً بعودتك')}</h1>
      <div style={{ display: 'grid', gap: 'var(--nl-space-md)' }}>
        <TextInput size="lg" label={t('Email', 'البريد الإلكتروني')} />
        <Button size="lg">{t('Sign in', 'تسجيل الدخول')}</Button>
      </div>
    </AuthLayout>
  ),
  Panel: () => <VariantMatrix variants={panelVariants} render={(p) => <div style={w('--sandbox-panel-preview-width')}><Panel density={p.density} title={t('Section title', 'عنوان القسم')} description={t('Short description of this section.', 'وصف قصير لهذا القسم.')} actions={<Button variant="outline" size="sm">{t('Action', 'إجراء')}</Button>}><p style={{ margin: 0 }}>{t('Content slot', 'محتوى القسم')}</p></Panel></div>} />,
  DetailItem: () => <VariantMatrix variants={detailItemVariants} render={(p) => <DetailItemSample p={p} t={t} />} />,
  DetailSection: () => (
    <VariantMatrix
      variants={detailSectionVariants}
      render={(p) => (
        <div style={w('--sandbox-content-width')}>
          <DetailSection columns={p.columns} title={t('Workshop Overview', 'نظرة عامة على الورشة')}>
            <DetailItem label={t('Assessment', 'التقييم')}>{t('CMMI Development v2.0', 'CMMI للتطوير الإصدار 2.0')}</DetailItem>
            <DetailItem label={t('Facilitator', 'الميسّر')}>{t('Sarah Chen', 'سارة تشين')}</DetailItem>
            <DetailItem label={t('Date', 'التاريخ')}>{t('Apr 1, 2026', '١ أبريل ٢٠٢٦')}</DetailItem>
          </DetailSection>
        </div>
      )}
    />
  ),
  FeedbackNote: () => <div style={w('--sandbox-feedback-width')}><FeedbackNote title={t('Reviewer requested a correction', 'طلب المراجع تصحيحاً')} status={<Badge tone="success">{t('Response recorded', 'تم تسجيل الرد')}</Badge>} message={t('Align the target with the national benchmark.', 'يرجى مواءمة المستهدف مع المعيار الوطني.')} meta={t('Khalid · Strategy Office · 12 Jun', 'خالد، مكتب الاستراتيجية، ١٢ يونيو')} response={{ title: t('Sara’s response', 'رد سارة'), text: t('Added the phased path from 2026 to 2028.', 'أُضيف مسار مرحلي من 2026 إلى 2028.') }} /></div>,
  TipCard: () => <div style={w('--sandbox-tip-width')}><TipCard title={t('Helpful Tip', 'نصيحة مفيدة')} description={t('Continuing your draft saves time: your answers are kept.', 'متابعة المسودة توفّر الوقت: تبقى إجاباتك محفوظة.')} /></div>,
  ListCard: () => <VariantMatrix variants={listCardVariants} render={(p) => <div style={w('--sandbox-list-card-width')}><ListCard {...p} title={t('In Scope', 'ضمن النطاق')}>{[t('Web + mobile beneficiary portal', 'بوابة المستفيدين على الويب والجوال'), t('Single sign-on with the national ID', 'تسجيل دخول موحّد بالهوية الوطنية')].map((x) => <BulletItem key={x} size="sm" tone={p.tone === 'accent' ? 'neutral' : p.tone}>{x}</BulletItem>)}</ListCard></div>} />,
  KpiCard: () => <VariantMatrix variants={kpiCardVariants} render={(p) => <div style={w('--sandbox-kpi-card-width')}><KpiCard isExpanded={p.isExpanded} overline={t('Enabler: Employee Capabilities', 'الممكّن: قدرات الموظفين')} title={t('KPI · Avg. Lead Response Time', 'المؤشر، متوسط زمن الاستجابة')} meta={t('Execution · Direction: Lower is better', 'التنفيذ، الاتجاه: الأقل أفضل')} value="66.67%" valueLabel={t('Performance', 'الأداء')}><p style={{ margin: 0 }} dir="ltr">= Total Response Hours ÷ Leads</p></KpiCard></div>} />,
  QuestionItem: () => <ul style={{ margin: 0, padding: 0, ...w('--sandbox-kpi-card-width') }}><QuestionItem number="Q1" badge={<Badge>{t('System generated', 'مُنشأ تلقائياً')}</Badge>} text={t('What do you do?', 'ماذا تفعل؟')} onEdit={() => {}} onDelete={() => {}} /></ul>,
  GroupedListGroup: () => <VariantMatrix variants={groupedListGroupVariants} render={(p) => <ul style={{ margin: 0, padding: 0, ...w('--sandbox-kpi-card-width') }}><GroupedListGroupSample isExpanded={p.isExpanded} t={t} /></ul>} />,
  GroupedList: () => <div style={w('--sandbox-kpi-card-width')}><GroupedListSample t={t} /></div>,
  FilterBar: () => <VariantMatrix variants={filterBarVariants} render={(p) => <div style={w('--sandbox-content-width')}><FilterBarSample p={p} t={t} /></div>} />,
  DataPanel: () => <VariantMatrix variants={dataPanelVariants} render={(p) => <div style={w('--sandbox-content-width')}><DataPanelSample p={p} t={t} /></div>} />,
  CardGrid: () => <VariantMatrix variants={cardGridVariants} render={(p) => <div style={w('--sandbox-content-width')}><CardGridSample columns={p.columns} t={t} /></div>} />,
  LevelItem: () => <VariantMatrix variants={levelItemVariants} render={(p) => <ul style={{ margin: 0, padding: 0 }}><LevelItem level={p.level} label={t(['Initial (0–20%)', 'Repeatable (21–40%)', 'Defined (41–60%)', 'Managed (61–80%)', 'Optimized (81–100%)'][p.level - 1], ['أولي (0–20%)', 'قابل للتكرار (21–40%)', 'محدد (41–60%)', 'مُدار (61–80%)', 'مُحسَّن (81–100%)'][p.level - 1])} /></ul>} />,
  LibraryCard: () => <VariantMatrix variants={libraryCardVariants} render={(p) => <div style={w('--sandbox-library-card-width')}><LibraryCardSample kind={p.kind} t={t} /></div>} />,
  SummaryPanel: () => <VariantMatrix variants={summaryPanelVariants} render={(p) => <div style={w('--sandbox-library-card-width')}><SummaryPanelSample visual={p.visual} t={t} /></div>} />,
  StatRow: () => <VariantMatrix variants={statRowVariants} render={(p) => <div style={w('--sandbox-content-width')}><StatRowSample count={p.count} t={t} /></div>} />,
};
