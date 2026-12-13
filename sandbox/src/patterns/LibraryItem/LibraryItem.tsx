import { Eye } from 'lucide-react';
import { useId, type LiHTMLAttributes, type ReactNode } from 'react';
import { Checkbox } from '../../components/Checkbox';
import { IconButton } from '../../components/IconButton';
import { cx } from '../../components/shared/cx';
import type { LibraryItemVariantProps } from './LibraryItem.variants';
import './LibraryItem.css';

export interface LibraryItemProps extends Omit<LiHTMLAttributes<HTMLLIElement>, 'title' | 'onChange'> {
  /** Figma `layout`. */
  layout?: LibraryItemVariantProps['layout'];
  /** Figma `state=selected`: the checkbox is checked. */
  isSelected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** Figma `title` / `titleAr` (names the checkbox). */
  title: ReactNode;
  /** Figma `hasBadges` + `tags` slot. */
  tags?: ReactNode;
  /** Figma `hasDescription` + `description`. */
  description?: ReactNode;
  /** Figma `hasMeta` + `metaLabel` + creator Link (default) or text (compact). */
  meta?: ReactNode;
  /** Figma `hasPreviewAction`: the preview button's name. */
  previewLabel?: string;
  onPreview?: () => void;
}

/** A selectable item in a LibraryPicker (li): checkbox, title and tags, description, meta, preview. */
export function LibraryItem({ layout = 'default', isSelected = false, onSelectedChange, title, tags, description, meta, previewLabel, onPreview, className, ...rest }: LibraryItemProps) {
  const id = useId();
  return (
    <li className={cx('nl-library-item', `nl-library-item--${layout}`, isSelected && 'nl-library-item--selected', className)} {...rest}>
      <Checkbox hasLabel={false} aria-labelledby={id} aria-describedby={description ? `${id}-d` : undefined} checked={isSelected} onChange={(e) => onSelectedChange?.(e.currentTarget.checked)} />
      <div className="nl-library-item__content">
        <div className="nl-library-item__title-row">
          <span id={id} className="nl-library-item__title">{title}</span>
          {layout === 'default' && tags}
        </div>
        {description && <span id={`${id}-d`} className="nl-library-item__description">{description}</span>}
        {meta && <span className="nl-library-item__meta">{meta}</span>}
      </div>
      {layout === 'default' && previewLabel && <IconButton variant="ghost" icon={Eye} aria-label={previewLabel} onClick={onPreview} />}
    </li>
  );
}
