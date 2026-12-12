import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { FactCard } from './FactCard';
import { figmaVariants } from './FactCard.variants';

type G = Record<string, unknown>;
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const card = (g: G, tone: 'neutral' | 'warning' | 'success') => (
  <div style={width}>
    <FactCard tone={tone} label={sample(g, 'Published · v.2', 'منشور · الإصدار ٢')} subtitle={sample(g, 'Description', 'الوصف')}>
      {sample(g, 'Raise satisfaction through faster service delivery.', 'رفع الرضا من خلال تقديم خدمة أسرع.')}
    </FactCard>
  </div>
);

const meta = preview.meta({ title: 'Components/Activity & RACI/FactCard', component: FactCard, args: { tone: 'neutral' }, render: (args, { globals }) => card(globals, args.tone ?? 'neutral') });

export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p.tone)} /> });
export const Warning = meta.story({ args: { tone: 'warning' } });
export const Success = meta.story({ args: { tone: 'success' } });
