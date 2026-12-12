import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Tabs';
export type TabsVariantProps = { count: number; variant: 'segmented' | 'underline' };
const counts = [4, 5, 6, 7, 8, 3, 2];
/** All 14 Figma variants without dir (28 / 2): count × variant. */
export const figmaVariants: FigmaVariant<TabsVariantProps>[] = counts.flatMap((count) => (['segmented', 'underline'] as const).map((variant) => ({ name: figmaName({ count: String(count), variant }), props: { count, variant } })));
