import { controlVariants } from '../shared/controlVariants.ts';

export const figmaSet = 'Checkbox';
export const checkedValues = [false, true, 'indeterminate'] as const;
/** All 12 Figma variants without dir (24 / 2). */
export const figmaVariants = controlVariants(checkedValues);
