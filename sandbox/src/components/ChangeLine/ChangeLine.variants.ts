import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ChangeLine';
export const tones = ['neutral', 'muted'] as const;
export type ChangeLineVariantProps = { tone: (typeof tones)[number] };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<ChangeLineVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
