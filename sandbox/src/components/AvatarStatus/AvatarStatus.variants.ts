import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'AvatarStatus';
export const statuses = ['online', 'offline'] as const;
export type AvatarStatusVariantProps = { status: (typeof statuses)[number] };
/** Both Figma variants (no dir). */
export const figmaVariants: FigmaVariant<AvatarStatusVariantProps>[] = statuses.map((status) => ({ name: figmaName({ status }), props: { status } }));
