import preview from '../../../.storybook/preview';
import { sample } from '../../components/shared/story';
import { TipCard } from './TipCard';

const meta = preview.meta({ title: 'Patterns/Containers/TipCard', component: TipCard, args: { title: '', description: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-tip-width)' }}><TipCard title={sample(globals, 'Helpful Tip', 'نصيحة مفيدة')} description={sample(globals, 'Continuing your draft saves time: your answers are kept.', 'متابعة المسودة توفّر الوقت: تبقى إجاباتك محفوظة.')} /></div> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
