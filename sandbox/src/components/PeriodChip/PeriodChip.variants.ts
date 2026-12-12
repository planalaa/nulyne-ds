import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'PeriodChip';
export const statuses = ['published', 'due', 'missing', 'notRequired', 'notEnded', 'outside'] as const;
export type PeriodChipVariantProps = { status: (typeof statuses)[number] };
/** All 6 Figma variants without dir (12 / 2). */
export const figmaVariants: FigmaVariant<PeriodChipVariantProps>[] = statuses.map((status) => ({ name: figmaName({ status }), props: { status } }));
