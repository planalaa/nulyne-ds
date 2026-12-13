import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { AuthHero } from './AuthHero';
import { figmaVariants } from './AuthHero.variants';

type G = Record<string, unknown>;
export const heroSample = (g: G, tone: 'brand' | 'secondary') => (
  <AuthHero tone={tone} headline={sample(g, 'A Unified Hub for Smarter Strategic Assessments', 'منصة موحّدة لتقييمات استراتيجية أذكى')} description={sample(g, 'Nulyne Assessment empowers you to plan, run and analyse assessments in one place.', 'يمكّنك نولاين للتقييم من التخطيط للتقييمات وتنفيذها وتحليلها في مكان واحد.')} />
);
const meta = preview.meta({ title: 'Patterns/Layout/AuthHero', component: AuthHero, args: { headline: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-panel-preview-width)' }}>{heroSample(globals, 'brand')}</div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-panel-preview-width)' }}>{heroSample(globals, p.tone)}</div>} /> });
