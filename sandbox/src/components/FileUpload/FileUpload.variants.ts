import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FileUpload';
export const states = ['default', 'dragOver', 'error'] as const;
/** dragOver is the live drag state; the preview forces it with data-nl-state. */
export type FileUploadVariantProps = { hasError: boolean; isDragOver: boolean };

/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<FileUploadVariantProps>[] = states.map((state) => ({ name: figmaName({ state }), props: { hasError: state === 'error', isDragOver: state === 'dragOver' }, state: state === 'dragOver' ? ('dragOver' as const) : undefined }));
