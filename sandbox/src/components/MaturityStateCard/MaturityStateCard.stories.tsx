import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { MaturityStateCard } from './MaturityStateCard';
import { figmaVariants } from './MaturityStateCard.variants';

type G = Record<string, unknown>;
const card = (g: G, side: 'current' | 'target') => (
  <div style={{ inlineSize: 'var(--sandbox-maturity-card-width)', blockSize: 'var(--sandbox-maturity-card-height)' }}>
    <MaturityStateCard side={side} label={side === 'current' ? sample(g, 'Current state', 'الوضع الحالي') : sample(g, 'Target state', 'الوضع المستهدف')} level={side === 'current' ? sample(g, 'Builder', 'بانٍ') : sample(g, 'Leader', 'رائد')} levelIndex={side === 'current' ? 2 : 4} />
  </div>
);
const meta = preview.meta({ title: 'Components/Data display/MaturityStateCard', component: MaturityStateCard, args: { label: '', level: '', levelIndex: 2 }, render: (_a, { globals }) => card(globals, 'current') });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => card(globals, p.side)} /> });
