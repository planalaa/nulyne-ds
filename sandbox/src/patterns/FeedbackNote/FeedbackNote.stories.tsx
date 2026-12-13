import preview from '../../../.storybook/preview';
import { Badge } from '../../components/Badge';
import { sample } from '../../components/shared/story';
import { FeedbackNote } from './FeedbackNote';

const meta = preview.meta({
  title: 'Patterns/Containers/FeedbackNote',
  component: FeedbackNote,
  args: { title: '', message: '' },
  render: (_a, { globals: g }) => (
    <div style={{ inlineSize: 'var(--sandbox-feedback-width)' }}>
      <FeedbackNote
        title={sample(g, 'Reviewer requested a correction', 'طلب المراجع تصحيحاً')}
        status={<Badge tone="success">{sample(g, 'Response recorded', 'تم تسجيل الرد')}</Badge>}
        message={sample(g, 'Align the target with the national benchmark.', 'يرجى مواءمة المستهدف مع المعيار الوطني.')}
        meta={sample(g, 'Khalid · Strategy Office · 12 Jun', 'خالد، مكتب الاستراتيجية، ١٢ يونيو')}
        response={{ title: sample(g, 'Sara’s response', 'رد سارة'), text: sample(g, 'Added the phased path from 2026 to 2028.', 'أُضيف مسار مرحلي من 2026 إلى 2028.') }}
      />
    </div>
  ),
});
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
