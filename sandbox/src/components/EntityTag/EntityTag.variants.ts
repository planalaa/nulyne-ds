import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'EntityTag';
export const sizes = ['sm', 'lg'] as const;
export const types = ['pillar', 'goal', 'enabler', 'aspiration', 'mission', 'initiative', 'project', 'value'] as const;
export type EntityTagVariantProps = { size: (typeof sizes)[number]; type: (typeof types)[number] };

/** All 16 Figma variants without dir (32 / 2). */
export const figmaVariants: FigmaVariant<EntityTagVariantProps>[] = cross({ size: sizes, type: types }).map((v) => ({ name: figmaName(v), props: v }));
