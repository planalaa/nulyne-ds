import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { AuthHero } from './AuthHero';
import { figmaVariants } from './AuthHero.variants';
import { heroSample } from './AuthHero.preview';

const meta = preview.meta({ title: 'Patterns/Layout/AuthHero', component: AuthHero, args: { headline: '' }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-panel-preview-width)' }}>{heroSample(globals, 'brand')}</div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-panel-preview-width)' }}>{heroSample(globals, p.tone)}</div>} /> });
