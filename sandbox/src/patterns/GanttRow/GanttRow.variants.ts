import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'GanttRow';
export type GanttRowVariantProps = { barStyle: 'default' | 'labelled'; rowType: 'initiative' | 'project'; status: 'success' | 'warning' | 'error' | 'completed'; isExpanded: boolean };
const statuses = ['success', 'warning', 'error', 'completed'] as const;
/** The 20 Figma variants without dir (40 / 2), in Figma order: default (initiative open / closed, project) per status, then labelled initiative and project. */
const rows: GanttRowVariantProps[] = [
  ...statuses.flatMap((status) => [
    { barStyle: 'default' as const, rowType: 'initiative' as const, status, isExpanded: true },
    { barStyle: 'default' as const, rowType: 'initiative' as const, status, isExpanded: false },
    { barStyle: 'default' as const, rowType: 'project' as const, status, isExpanded: false },
  ]),
  ...statuses.map((status) => ({ barStyle: 'labelled' as const, rowType: 'initiative' as const, status, isExpanded: false })),
  ...statuses.map((status) => ({ barStyle: 'labelled' as const, rowType: 'project' as const, status, isExpanded: false })),
];
export const figmaVariants: FigmaVariant<GanttRowVariantProps>[] = rows.map((p) => ({ name: figmaName(p), props: p }));
