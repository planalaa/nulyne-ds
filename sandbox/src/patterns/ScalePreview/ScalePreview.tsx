import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { ScalePreviewVariantProps } from './ScalePreview.variants';
import './ScalePreview.css';

export interface ScalePreviewProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `type`: a score scale (type and range lines) or a level scale (LevelItems). */
  type?: ScalePreviewVariantProps['type'];
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** Figma `typeLine`, `rangeLine` (score). */
  typeLine?: ReactNode;
  rangeLine?: ReactNode;
  /** Figma `levels` slot (level): LevelItems. */
  levels?: ReactNode;
}

/** A read-only preview of a score or level scale. */
export function ScalePreview({ type = 'score', title, typeLine, rangeLine, levels, className, ...rest }: ScalePreviewProps) {
  return (
    <div className={cx('nl-scale-preview', className)} {...rest}>
      <span className="nl-scale-preview__title">{title}</span>
      {type === 'score' ? (
        <>
          {typeLine && <span className="nl-scale-preview__line">{typeLine}</span>}
          {rangeLine && <span className="nl-scale-preview__line">{rangeLine}</span>}
        </>
      ) : <ul className="nl-scale-preview__levels">{levels}</ul>}
    </div>
  );
}
