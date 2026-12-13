import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'AuthHero';
export type AuthHeroVariantProps = { tone: 'brand' | 'secondary' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<AuthHeroVariantProps>[] = (['brand', 'secondary'] as const).map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
