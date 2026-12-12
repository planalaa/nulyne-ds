import { useId, useState, type ReactNode } from 'react';
import { Button } from '../Button';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import { Tag } from '../Tag';
import { TextInput } from '../TextInput';
import './TagInput.css';

export interface TagInputProps {
  /** Figma `label` / `labelAr`. */
  label?: ReactNode;
  /** The tags. */
  value?: string[];
  /** Called with the new list. */
  onChange?: (tags: string[]) => void;
  /** Placeholder of the text field ("Add tag"). */
  placeholder?: string;
  /** Button label ("Add"). */
  addLabel?: string;
  className?: string;
}

/** Handoff (22 Nov): TextInput md (no label) + Button secondary md "Add" (Enter also adds) + Tags below, wrapping. */
export function TagInput({ label, value = [], onChange, placeholder, addLabel, className }: TagInputProps) {
  const [text, setText] = useState('');
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const labelId = useId();
  const add = () => {
    const t = text.trim();
    if (t && !value.includes(t)) onChange?.([...value, t]);
    setText('');
  };
  return (
    <div ref={ref} role="group" aria-labelledby={labelId} className={cx('nl-tag-input', className)}>
      <span id={labelId} className="nl-tag-input__label">
        {label}
      </span>
      <div className="nl-tag-input__row">
        <TextInput
          hasLabel={false}
          aria-labelledby={labelId}
          placeholder={placeholder}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              add();
            }
          }}
          size="md"
          className="nl-tag-input__field"
        />
        <Button variant="secondary" size="md" onClick={add}>
          {addLabel ?? (isRtl ? 'إضافة' : 'Add')}
        </Button>
      </div>
      {value.length > 0 && (
        <ul className="nl-tag-input__tags">
          {value.map((t) => (
            <li key={t}>
              <Tag onRemove={() => onChange?.(value.filter((x) => x !== t))}>{t}</Tag>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
