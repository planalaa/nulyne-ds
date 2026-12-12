import preview from '../../../.storybook/preview';
import { BulletItem } from '../BulletItem';
import { sample } from '../shared/story';
import { RecommendationCard } from './RecommendationCard';

const meta = preview.meta({
  title: 'Components/Result parts/RecommendationCard',
  component: RecommendationCard,
  render: (_a, { globals }) => (
    <RecommendationCard title={sample(globals, 'Organization-wide KPIs', 'مؤشرات الأداء على مستوى المؤسسة')} tags={[sample(globals, 'Strategic Planning', 'التخطيط الاستراتيجي'), sample(globals, 'Resource Alignment', 'مواءمة الموارد'), 'Q2']}>
      <BulletItem>{sample(globals, 'Define a balanced set of KPIs aligned to strategic objectives.', 'حدد مجموعة متوازنة من مؤشرات الأداء المرتبطة بالأهداف الاستراتيجية.')}</BulletItem>
      <BulletItem>{sample(globals, 'Ensure KPIs are SMART.', 'تأكد من أن المؤشرات ذكية.')}</BulletItem>
    </RecommendationCard>
  ),
});
/** Figma has one variant (dir). */
export const Default = meta.story({});
export const AllVariants = meta.story({});
