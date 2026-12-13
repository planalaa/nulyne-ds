import { figmaName, type FigmaVariant } from '../shared/variants.ts';
import { statusTones } from '../shared/statusTones.ts';

export const figmaSet = 'StatusBarSegment';
export type StatusBarSegmentVariantProps = { tone: (typeof statusTones)[number] };
/** All 14 Figma variants (no dir). */
export const figmaVariants: FigmaVariant<StatusBarSegmentVariantProps>[] = statusTones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
