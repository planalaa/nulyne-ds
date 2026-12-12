import type { ReactNode } from 'react';

/**
 * Built components shown on the sandbox Components page, keyed by Figma set name.
 * Each entry renders every variant and state of the set (from its <Name>.variants.ts).
 * Add a set here when it is built (skill build-react-component, step 4).
 */
export const catalog: Record<string, () => ReactNode> = {};
