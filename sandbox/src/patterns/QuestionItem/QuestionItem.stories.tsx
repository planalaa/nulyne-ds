import preview from '../../../.storybook/preview';
import { Badge } from '../../components/Badge';
import { sample } from '../../components/shared/story';
import { QuestionItem } from './QuestionItem';

const meta = preview.meta({ title: 'Patterns/Containers/QuestionItem', component: QuestionItem, args: { number: 'Q1', text: '' }, render: (_a, { globals: g }) => <ul style={{ margin: 0, padding: 0, inlineSize: 'var(--sandbox-kpi-card-width)' }}><QuestionItem number="Q1" badge={<Badge>{sample(g, 'System generated', 'مُنشأ تلقائياً')}</Badge>} text={sample(g, 'What do you do?', 'ماذا تفعل؟')} onEdit={() => {}} onDelete={() => {}} /></ul> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
