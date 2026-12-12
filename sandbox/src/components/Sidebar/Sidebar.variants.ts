import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Sidebar';
export const products = ['insights', 'strategy', 'strategyWorkspace'] as const;
export type SidebarVariantProps = { product: (typeof products)[number]; isCollapsed: boolean };
/** All 6 Figma variants without dir (12 / 2): product × isCollapsed. */
export const figmaVariants: FigmaVariant<SidebarVariantProps>[] = cross({ product: products, isCollapsed: [false, true] }).map((p) => ({ name: figmaName(p), props: p }));
