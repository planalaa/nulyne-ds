import { controlVariants } from '../shared/controlVariants.ts';

export const figmaSet = 'Toggle';
export const checkedValues = [false, true] as const;
/** All 8 Figma variants without dir (16 / 2). */
export const figmaVariants = controlVariants(checkedValues);
