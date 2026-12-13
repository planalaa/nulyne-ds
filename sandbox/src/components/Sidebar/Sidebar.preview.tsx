import { ArrowUpWideNarrow, Bell, Calendar, ChartColumn, ChartNoAxesColumn, CircleCheck, Clipboard, ClipboardCheck, Clock, Database, FileText, Folder, House, Inbox, LayoutGrid, Lightbulb, List, MessageSquare, Settings, Shield, Tag, Target, User, Users, UsersRound, Wrench } from 'lucide-react';
import { Badge } from '../Badge';
import { SidebarItem } from '../SidebarItem';
import { Sidebar, type SidebarProps } from './Sidebar';
import { SidebarSection } from './SidebarSection';
import type { SidebarVariantProps } from './Sidebar.variants';

/** Navigation samples per product, from Figma (Arabic item labels are our own; footer and section copy is Figma's). */
export function SidebarSample({ p, t, onCollapsedChange, hasConfiguration = true, selected }: { p: SidebarVariantProps; t: (en: string, ar: string) => string; onCollapsedChange?: SidebarProps['onCollapsedChange']; hasConfiguration?: boolean; selected?: string }) {
  const sel = (en: string, isDefault = false) => (selected ? selected === en : isDefault);
  const count = (n: number) => <Badge>{t(String(n), n.toLocaleString('ar-EG'))}</Badge>;
  const user = p.product === 'strategyWorkspace' ? { name: t('Sarah Chen', 'سارة تشين'), role: t('Strategist', 'استراتيجي'), initials: t('SC', 'ست') } : { name: t('Ahmed Hassan', 'أحمد حسن'), role: t('Admin', 'مدير النظام') };
  let nav;
  if (p.product === 'insights') {
    nav = (
      <>
        <SidebarSection>
          <SidebarItem icon={House} label={t('Dashboard', 'لوحة التحكم')} isSelected={sel('Dashboard', true)} />
          <SidebarItem icon={FileText} label={t('Assessment Models', 'نماذج التقييم')} />
          <SidebarItem icon={Tag} label={t('Pillar Library', 'مكتبة المحاور')} />
          <SidebarItem icon={ClipboardCheck} label={t('My Assessments', 'تقييماتي')} badge={count(3)} />
          <SidebarItem icon={Clock} label={t('History', 'السجل')} isSelected={sel('History')} />
          <SidebarItem icon={UsersRound} label={t('Lists', 'القوائم')} />
        </SidebarSection>
        {hasConfiguration && (
          <SidebarSection title={t('Configuration', 'التهيئة')}>
            <SidebarItem icon={ChartColumn} label={t('Score Scales', 'مقاييس الدرجات')} />
            <SidebarItem icon={ArrowUpWideNarrow} label={t('Level Scales', 'مقاييس المستويات')} />
            <SidebarItem icon={Settings} label={t('Settings', 'الإعدادات')} />
          </SidebarSection>
        )}
      </>
    );
  } else if (p.product === 'strategy') {
    nav = (
      <>
        <SidebarSection>
          <SidebarItem icon={Target} label={t('Strategies', 'الاستراتيجيات')} isSelected />
          <SidebarItem icon={ChartNoAxesColumn} label={t('Reports', 'التقارير')} />
          <SidebarItem icon={Database} label={t('KPI Library', 'مكتبة المؤشرات')} />
          <SidebarItem icon={Users} label={t('Workshops', 'ورش العمل')} isExpanded />
          <SidebarItem icon={Calendar} level={2} label={t('My Workshops', 'ورش عملي')} badge={count(2)} />
          <SidebarItem icon={Clock} level={2} label={t('Workshop History', 'سجل ورش العمل')} />
          <SidebarItem icon={Folder} label={t('My Projects', 'مشاريعي')} />
          <SidebarItem icon={List} label={t('Lists', 'القوائم')} />
          <SidebarItem icon={Clipboard} label={t('Audit log', 'سجل التدقيق')} />
        </SidebarSection>
        {hasConfiguration && (
          <SidebarSection title={t('Configurations', 'التهيئة')}>
            <SidebarItem icon={Shield} label={t('Roles and Permissions', 'الأدوار والصلاحيات')} />
            <SidebarItem icon={User} label={t('Users', 'المستخدمون')} />
          </SidebarSection>
        )}
      </>
    );
  } else {
    nav = (
      <>
        <SidebarSection title={t('Executive', 'تنفيذي')}>
          <SidebarItem icon={LayoutGrid} label={t('Command Center', 'مركز القيادة')} />
          <SidebarItem icon={House} label={t('Home', 'الرئيسية')} />
          <SidebarItem icon={CircleCheck} label={t('My Work', 'أعمالي')} />
        </SidebarSection>
        <SidebarSection title={t('Strategy', 'الاستراتيجية')}>
          <SidebarItem icon={Folder} label={t('Strategies', 'الاستراتيجيات')} isSelected />
          <SidebarItem icon={Lightbulb} label={t('Workshops', 'ورش العمل')} />
          <SidebarItem icon={Inbox} label={t('Approval Inbox', 'صندوق الموافقات')} badge={count(3)} />
        </SidebarSection>
        <SidebarSection title={t('Capabilities', 'القدرات')}>
          <SidebarItem icon={Wrench} label={t('Enablers', 'الممكّنات')} />
          <SidebarItem icon={MessageSquare} label={t('Gaps & Recommendations', 'الفجوات والتوصيات')} />
          <SidebarItem icon={ChartNoAxesColumn} label={t('KPI Library', 'مكتبة مؤشرات الأداء')} />
        </SidebarSection>
        <SidebarSection title={t('System', 'النظام')}>
          <SidebarItem icon={Bell} label={t('Notifications', 'الإشعارات')} badge={count(12)} />
          <SidebarItem icon={Settings} label={t('Admin', 'الإدارة')} />
        </SidebarSection>
      </>
    );
  }
  return (
    <Sidebar product={p.product} isCollapsed={p.isCollapsed} onCollapsedChange={onCollapsedChange ?? (() => {})} user={user} workspace={{ label: t('Ministry of Sport', 'وزارة الرياضة') }} license={t('Organization + AI', 'المؤسسة + الذكاء الاصطناعي')}>
      {nav}
    </Sidebar>
  );
}
