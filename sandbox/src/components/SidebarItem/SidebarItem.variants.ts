import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'SidebarItem';
export type SidebarItemVariantProps = { level: 1 | 2; isSelected: boolean; isCollapsed: boolean };
const states = ['default', 'hover', 'selected', 'focus'] as const;
/** All 12 Figma variants without dir (24 / 2): level 1 × 4 states × collapsed; level 2 × 4 states. */
export const figmaVariants: FigmaVariant<SidebarItemVariantProps>[] = [
  ...states.flatMap((state) => [false, true].map((isCollapsed) => ({ level: 1 as const, state, isCollapsed }))),
  ...states.map((state) => ({ level: 2 as const, state, isCollapsed: false })),
].map((v) => ({
  name: figmaName({ level: String(v.level), state: v.state, isCollapsed: String(v.isCollapsed) }),
  props: { level: v.level, isSelected: v.state === 'selected', isCollapsed: v.isCollapsed },
  state: v.state === 'hover' || v.state === 'focus' ? (v.state as InteractionState) : undefined,
}));
