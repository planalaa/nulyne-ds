// Plain data helpers for <Name>.variants.ts files. No React or icon imports here or in
// variants files: scripts/check-variants.mjs loads them with Node to count them against Figma.

/** hover / focus / pressed are CSS states, not props. In previews they are forced with data-nl-state. */
export type InteractionState = 'hover' | 'focus' | 'pressed';

/** One Figma variant (without dir), as code: its props, plus a forced CSS state if it is one. */
/** A forced state in previews: an interaction state, or a live state such as FileUpload's dragOver. */
export type PreviewState = InteractionState | 'dragOver';

export type FigmaVariant<P> = { name: string; props: P; state?: PreviewState };

/** Every combination of the given axes, in axis order (first axis varies slowest). */
export function cross<T extends Record<string, readonly unknown[]>>(axes: T): Array<{ [K in keyof T]: T[K][number] }> {
  let rows: Array<Record<string, unknown>> = [{}];
  for (const [key, values] of Object.entries(axes)) {
    rows = rows.flatMap((row) => values.map((v) => ({ ...row, [key]: v })));
  }
  return rows as Array<{ [K in keyof T]: T[K][number] }>;
}

/** Figma variant name from its property values, in the given order: "variant=primary, size=md". */
export function figmaName(values: Record<string, unknown>): string {
  return Object.entries(values)
    .map(([k, v]) => `${k}=${String(v)}`)
    .join(', ');
}
