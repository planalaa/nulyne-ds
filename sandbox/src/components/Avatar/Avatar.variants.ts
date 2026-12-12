import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Avatar';
export const types = ['initials', 'icon', 'image'] as const;
export const variants = ['subtle', 'solid'] as const;
export const sizes = ['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;
export type AvatarVariantProps = { type: (typeof types)[number]; variant: (typeof variants)[number]; size: (typeof sizes)[number] };
/** All 54 Figma variants without dir (108 / 2). */
export const figmaVariants: FigmaVariant<AvatarVariantProps>[] = cross({ type: types, variant: variants, size: sizes }).map((v) => ({ name: figmaName(v), props: v }));
