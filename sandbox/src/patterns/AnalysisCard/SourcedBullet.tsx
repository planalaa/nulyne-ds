import type { ReactNode } from 'react';
import { BulletItem } from '../../components/BulletItem';

/** A gap or recommendation with its source label ("Manual", "AI-generated", "AI-edited"), as Figma's mixed-style bullet text. */
export function SourcedBullet({ children, source }: { children: ReactNode; source?: ReactNode }) {
  return <BulletItem>{children}{source && <> <span className="nl-analysis-source">{source}</span></>}</BulletItem>;
}
