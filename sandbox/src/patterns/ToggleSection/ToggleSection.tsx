import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { Toggle } from '../../components/Toggle';
import { cx } from '../../components/shared/cx';
import './ToggleSection.css';

export interface ToggleSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'onChange'> {
  /** Figma `checked` + `state=disabled`. */
  checked?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Figma `title` / `titleAr` (the toggle's name) and `hasDescription` + `description`. */
  title: ReactNode;
  description?: ReactNode;
  /** Figma `hasStatus` (a Badge) and `hasAction` (a Button), beside the title. */
  status?: ReactNode;
  action?: ReactNode;
  /** Figma `content` slot: shown when on. */
  children?: ReactNode;
}

/** An optional part of a form: a toggle that reveals its content. */
export function ToggleSection({ checked = false, disabled = false, onCheckedChange, title, description, status, action, children, className, ...rest }: ToggleSectionProps) {
  const id = useId();
  return (
    <div className={cx('nl-toggle-section', disabled && 'nl-toggle-section--disabled', className)} {...rest}>
      <div className="nl-toggle-section__header">
        <Toggle hasLabel={false} aria-labelledby={id} aria-describedby={description ? `${id}-d` : undefined} aria-controls={`${id}-c`} checked={checked} disabled={disabled} onChange={(e) => onCheckedChange?.(e.currentTarget.checked)} />
        <div className="nl-toggle-section__titles">
          <div className="nl-toggle-section__title-row"><span id={id} className="nl-toggle-section__title">{title}</span>{status}{action}</div>
          {description && <span id={`${id}-d`} className="nl-toggle-section__description">{description}</span>}
        </div>
      </div>
      <div id={`${id}-c`} className="nl-toggle-section__content" hidden={!checked}>{children}</div>
    </div>
  );
}
