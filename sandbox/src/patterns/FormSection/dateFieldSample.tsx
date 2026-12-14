import { Calendar } from 'lucide-react';
import { useState } from 'react';
import { TextInput } from '../../components/TextInput';
import { useDateField } from '../../components/shared/dateField';

type T = (en: string, ar: string) => string;

/**
 * The date field pattern in a preview (not a DS component): TextInput iconInside + end IconButton "Choose date"
 * (handoff §5; Figma `hasTrailingIcon` + `trailingIcon`, made a button with `onTrailingIconClick`). Calendar popover: not built. Dates show as "dd / mm / yyyy" in the page's digits; either digit set can be typed.
 */
export function DateFieldSample({ t, label, initial, isRequired = false }: { t: T; label: string; initial: Date | null; isRequired?: boolean }) {
  const [value, setValue] = useState<Date | null>(initial);
  const f = useDateField(value, setValue);
  return (
    <TextInput
      ref={f.ref}
      size="lg"
      type="iconInside"
      hasLeadingIcon={false}
      label={label}
      isRequired={isRequired}
      error={f.invalid ? t('Enter a date as dd / mm / yyyy', 'أدخل التاريخ بصيغة يوم / شهر / سنة') : undefined}
      hasTrailingIcon
      trailingIcon={Calendar}
      trailingIconLabel={t('Choose date', 'اختر التاريخ')}
      onTrailingIconClick={f.choose}
      {...f.inputProps}
    />
  );
}
