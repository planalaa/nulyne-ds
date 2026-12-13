import preview from '../../../.storybook/preview';
import { PageHeader } from '../../components/PageHeader';
import { SidebarSample } from '../../components/Sidebar/Sidebar.preview';
import { TopBar } from '../../components/TopBar';
import { sample } from '../../components/shared/story';
import { Panel } from '../Panel';
import { AppShell } from './AppShell';

type G = Record<string, unknown>;
const shell = (g: G) => {
  const t = (en: string, ar: string) => sample(g, en, ar);
  return (
    <div style={{ blockSize: 'var(--sandbox-screen-height)' }}>
      <AppShell sidebar={<SidebarSample p={{ product: 'insights', isCollapsed: false }} t={t} />} topBar={<TopBar title={t('Admin Dashboard', 'لوحة تحكم المسؤول')} subtitle={t('Assessment Management System', 'نظام إدارة التقييمات')} user={{ name: t('Ahmed Hassan', 'أحمد حسن'), role: t('Admin', 'مسؤول') }} />}>
        <PageHeader title={t('Assessment Models Library', 'مكتبة نماذج التقييم')} description={t('Choose from built-in models or create your own assessment framework', 'اختر من النماذج المدمجة أو أنشئ إطار تقييم خاصاً بك')} />
        <Panel title={t('Section title', 'عنوان القسم')}><p style={{ margin: 0 }}>{t('Content slot', 'محتوى القسم')}</p></Panel>
      </AppShell>
    </div>
  );
};
const meta = preview.meta({ title: 'Patterns/Layout/AppShell', component: AppShell, parameters: { layout: 'fullscreen' }, args: { sidebar: null, topBar: null, children: null }, render: (_a, { globals }) => shell(globals) });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
