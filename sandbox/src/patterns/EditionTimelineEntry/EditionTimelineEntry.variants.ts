import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'EditionTimelineEntry';
export type EditionTimelineEntryVariantProps = { type: 'published' | 'notEnded' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<EditionTimelineEntryVariantProps>[] = (['published', 'notEnded'] as const).map((type) => ({ name: figmaName({ type }), props: { type } }));
