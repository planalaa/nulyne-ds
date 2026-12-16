import { LucideProvider } from 'lucide-react';
import type { ReactNode } from 'react';

/**
 * Every Lucide icon draws the icon/strokeWidth token (1px) at any size. nonScalingStroke does the work here:
 * absoluteStrokeWidth calculates from a numeric strokeWidth and the size prop, while ours are a var() and a CSS size.
 * It stays on for icons that are given both as numbers.
 */
export function IconDefaults({ children }: { children: ReactNode }) {
  return (
    <LucideProvider strokeWidth="var(--nl-icon-stroke-width)" absoluteStrokeWidth nonScalingStroke>
      {children}
    </LucideProvider>
  );
}
