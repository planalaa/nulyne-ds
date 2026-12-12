import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FileItem';
export const states = ['uploaded', 'uploading', 'error'] as const;
export type FileItemVariantProps = { status: (typeof states)[number] };
/** All 3 Figma variants without dir (6 / 2). Figma `state` is the handoff's `status` (F89). */
export const figmaVariants: FigmaVariant<FileItemVariantProps>[] = states.map((state) => ({ name: figmaName({ state }), props: { status: state } }));
