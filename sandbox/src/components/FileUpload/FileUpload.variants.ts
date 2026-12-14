import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FileUpload';
export const states = ['default', 'dragOver', 'error', 'focus'] as const;
/** dragOver is the live drag state; the preview forces it with data-nl-state. */
export type FileUploadVariantProps = { hasError: boolean; isDragOver: boolean };

/** All 4 Figma variants without dir (8 / 2). focus is a CSS state (focus-within), forced in previews (F66, 13 Dec). */
export const figmaVariants: FigmaVariant<FileUploadVariantProps>[] = states.map((state) => ({ name: figmaName({ state }), props: { hasError: state === 'error', isDragOver: state === 'dragOver' }, state: state === 'dragOver' ? ('dragOver' as const) : state === 'focus' ? ('focus' as const) : undefined }));
