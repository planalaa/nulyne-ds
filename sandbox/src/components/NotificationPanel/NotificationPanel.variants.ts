import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'NotificationPanel';
export const contents = ['list', 'empty'] as const;
export type NotificationPanelVariantProps = { content: (typeof contents)[number] };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<NotificationPanelVariantProps>[] = contents.map((content) => ({ name: figmaName({ content }), props: { content } }));
