import { LucideProvider } from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * Every Lucide icon draws the icon/strokeWidth token (1px) at any size. absoluteStrokeWidth alone works from the size
 * prop; our icons get their size from CSS tokens, so nonScalingStroke keeps the stroke absolute there too.
 */
export function IconDefaults({ children }: { children: ReactNode }) {
  return (
    <LucideProvider strokeWidth="var(--nl-icon-stroke-width)" absoluteStrokeWidth nonScalingStroke>
      {children}
    </LucideProvider>
  );
}
