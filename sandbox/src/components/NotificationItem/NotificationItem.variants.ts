import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'NotificationItem';
export const states = ['unread', 'read'] as const;
export const tones = ['info', 'accent', 'success', 'warning', 'error'] as const;
export type NotificationItemVariantProps = { state: (typeof states)[number]; tone: (typeof tones)[number] };
/** All 10 Figma variants without dir (20 / 2). */
export const figmaVariants: FigmaVariant<NotificationItemVariantProps>[] = cross({ state: states, tone: tones }).map((v) => ({ name: figmaName(v), props: v }));
