/** Sample text for stories: English, or Arabic when the toolbar direction is RTL. Arabic samples are our own. */
export function sample(globals: Record<string, unknown>, en: string, ar: string): string {
  return globals.dir === 'rtl' ? ar : en;
}

/** pseudo-states parameters for one interaction state on the whole story. */
export const pseudo = {
  hover: { pseudo: { hover: true } },
  focusVisible: { pseudo: { focusVisible: true } },
  pressed: { pseudo: { active: true } },
} as const;
