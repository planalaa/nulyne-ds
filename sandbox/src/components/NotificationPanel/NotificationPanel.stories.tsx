import { CircleCheck, ClipboardCheck, Clock, Star } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { NotificationItem } from '../NotificationItem';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { NotificationPanel } from './NotificationPanel';
import { figmaVariants } from './NotificationPanel.variants';

type G = Record<string, unknown>;
const items = (g: G) => (
  <>
    <NotificationItem icon={ClipboardCheck} tone="info" state="unread" title={sample(g, 'New execution assigned', 'تم إسناد تنفيذ جديد')} message={sample(g, 'You were assigned to Q2 Leadership Review.', 'تم إسنادك إلى مراجعة القيادة للربع الثاني.')} time={sample(g, '2 min ago', 'قبل ٢ دقيقة')} />
    <NotificationItem icon={Clock} tone="accent" state="unread" title={sample(g, 'Pending submissions reminder', 'تذكير بالإجابات المعلّقة')} message={sample(g, '3 participants have not submitted yet.', '٣ مشاركين لم يرسلوا إجاباتهم بعد.')} time={sample(g, '1 hour ago', 'قبل ساعة')} />
    <NotificationItem icon={CircleCheck} tone="success" state="read" title={sample(g, 'Execution results published', 'تم نشر نتائج التنفيذ')} message={sample(g, 'Results for Digital Maturity are ready.', 'نتائج النضج الرقمي جاهزة.')} time={sample(g, 'Yesterday', 'أمس')} />
    <NotificationItem icon={Star} tone="warning" state="read" title={sample(g, 'New score scale created', 'تم إنشاء مقياس درجات جديد')} message={sample(g, 'A 5-point scale was added.', 'أُضيف مقياس من ٥ نقاط.')} time={sample(g, '2 days ago', 'قبل يومين')} />
  </>
);
const meta = preview.meta({ title: 'Components/Top bar/NotificationPanel', component: NotificationPanel, render: (args, { globals }) => <NotificationPanel {...args}>{items(globals)}</NotificationPanel> });
export const Default = meta.story({});
export const Empty = meta.story({ args: { content: 'empty' } });
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <NotificationPanel {...p}>{items(globals)}</NotificationPanel>} /> });
