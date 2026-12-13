import { Calendar } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { TextInput } from '../TextInput';
import { formatDate, parseDate } from './digits';
import { useIsRtl } from './useIsRtl';

export interface DateInputProps {
  label: ReactNode;
  isRequired?: boolean;
  value: Date | null;
  onChange?: (value: Date | null) => void;
  separator?: string;
  size?: 'md' | 'lg';
  className?: string;
  invalidMessage?: string;
}

/**
 * A date field on TextInput (iconInside + calendar icon; the DS has no date picker set yet).
 * Shows the date in the page's digits (Arabic-Indic in RTL, F148) and accepts typing in either digit set.
 */
export function DateInput({ label, isRequired, value, onChange, separator = '-', size = 'lg', className, invalidMessage }: DateInputProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const [text, setText] = useState('');
  const [invalid, setInvalid] = useState(false);
  const time = value?.getTime();
  useEffect(() => { setText(time != null ? formatDate(new Date(time), isRtl, separator) : ''); }, [time, isRtl, separator]);
  return (
    <div ref={ref} className={className}>
      <TextInput
        size={size} type="iconInside" hasLeadingIcon leadingIcon={Calendar} label={label} isRequired={isRequired}
        value={text} inputMode="numeric" error={invalid ? invalidMessage : undefined}
        onChange={(e) => setText(e.currentTarget.value)}
        onBlur={() => {
          if (!text.trim()) { setInvalid(false); onChange?.(null); return; }
          const d = parseDate(text);
          setInvalid(!d);
          if (d) { onChange?.(d); setText(formatDate(d, isRtl, separator)); }
        }}
      />
    </div>
  );
}
