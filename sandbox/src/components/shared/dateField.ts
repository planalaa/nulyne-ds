import { useEffect, useState, type ChangeEvent } from 'react';
import { formatDate, parseDate } from './digits';
import { useIsRtl } from './useIsRtl';

/** The date separator, as the Strategy reference writes dates ("15 / 04 / 2026"). */
export const DATE_SEPARATOR = ' / ';

/**
 * The date field is a TextInput pattern, not a component (handoff §5, 12 Nov): TextInput `iconInside` without a leading icon,
 * plus an end IconButton "Choose date" (Figma `hasTrailingIcon` + `trailingIcon`, a button through `onTrailingIconClick` + `trailingIconLabel`). This hook holds its behaviour: shows the date in the page's
 * digits (Latin in both languages, Mustafa #23), accepts typing in either digit set, flags impossible dates on blur.
 * Attach `ref` and spread `inputProps` on the TextInput; pass `choose` as `onTrailingIconClick` (calendar popover: not built, v1).
 */
export function useDateField(value: Date | null, onChange?: (value: Date | null) => void) {
  const [ref, isRtl] = useIsRtl<HTMLInputElement>();
  const [text, setText] = useState('');
  const [invalid, setInvalid] = useState(false);
  const time = value?.getTime();
  useEffect(() => { setText(time != null ? formatDate(new Date(time), isRtl, DATE_SEPARATOR) : ''); }, [time, isRtl]);
  return {
    ref,
    invalid,
    inputProps: {
      value: text,
      inputMode: 'numeric' as const,
      onChange: (e: ChangeEvent<HTMLInputElement>) => setText(e.currentTarget.value),
      onBlur: () => {
        if (!text.trim()) { setInvalid(false); onChange?.(null); return; }
        const d = parseDate(text);
        setInvalid(!d);
        if (d) { onChange?.(d); setText(formatDate(d, isRtl, DATE_SEPARATOR)); }
      },
    },
    /** The "Choose date" button: puts focus in the field and selects the date (v1 has no calendar popover). */
    choose: () => { ref.current?.focus(); ref.current?.select(); },
  };
}
