import { MessageSquare } from 'lucide-react';
import { useId, type FormHTMLAttributes, type ReactNode } from 'react';
import { Button } from '../../components/Button';
import { TextInput } from '../../components/TextInput';
import { cx } from '../../components/shared/cx';
import './Composer.css';

export interface ComposerProps extends Omit<FormHTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  /** Figma `hasLabel` + `label` (names the field). */
  label: ReactNode;
  placeholder?: string;
  value?: string;
  onValueChange?: (v: string) => void;
  submitLabel: string;
  onPost?: (v: string) => void;
  /** Figma `hasNote` + `note`. */
  note?: ReactNode;
}

/** Post a short update (e.g. on a KPI): label, input + Post button, note. A form; Enter posts. */
export function Composer({ label, placeholder, value, onValueChange, submitLabel, onPost, note, className, ...rest }: ComposerProps) {
  const id = useId();
  return (
    <form className={cx('nl-composer', className)} onSubmit={(e) => { e.preventDefault(); onPost?.(value ?? ''); }} {...rest}>
      <span id={id} className="nl-composer__label">{label}</span>
      <div className="nl-composer__row">
        <TextInput className="nl-composer__input" type="iconInside" hasLabel={false} aria-labelledby={id} aria-describedby={note ? `${id}-n` : undefined} hasLeadingIcon leadingIcon={MessageSquare} placeholder={placeholder} value={value} onChange={(e) => onValueChange?.(e.currentTarget.value)} />
        <Button type="submit">{submitLabel}</Button>
      </div>
      {note && <span id={`${id}-n`} className="nl-composer__note">{note}</span>}
    </form>
  );
}
