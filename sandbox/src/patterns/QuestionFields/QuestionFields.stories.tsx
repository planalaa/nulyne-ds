import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { QuestionFields } from './QuestionFields';
import { QuestionFieldsSample } from './QuestionFields.preview';

const meta = preview.meta({ title: 'Patterns/Planning and libraries/QuestionFields', component: QuestionFields, args: { question: null, answerType: null }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-feedback-width)', maxInlineSize: '100%' }}><QuestionFieldsSample t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
