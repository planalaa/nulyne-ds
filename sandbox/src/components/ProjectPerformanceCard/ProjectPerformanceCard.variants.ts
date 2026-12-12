import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ProjectPerformanceCard';
export const achievementTones = ['success', 'warning', 'error'] as const;
export type ProjectPerformanceCardVariantProps = { achievementTone: (typeof achievementTones)[number] };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<ProjectPerformanceCardVariantProps>[] = achievementTones.map((achievementTone) => ({ name: figmaName({ achievementTone }), props: { achievementTone } }));
