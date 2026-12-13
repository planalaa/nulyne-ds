import { useState } from 'react';
import { ProgramsField } from '../TableField/TableField.preview';
import { ToggleSection } from './ToggleSection';
import type { ToggleSectionVariantProps } from './ToggleSection.variants';

type T = (en: string, ar: string) => string;
/** Figma sample (Arabic from Figma, except "١٠٠٪" which becomes "100%" by the digits rule, F149). */
export function ProgramsToggle({ t, checked: initial, disabled = false }: { t: T; checked: boolean; disabled?: boolean }) {
  const [on, setOn] = useState(initial);
  return (
    <ToggleSection checked={on} disabled={disabled} onCheckedChange={setOn} title={t('Contribute with Programs', 'المساهمة في البرامج')}
      description={t('Declare which organization Programs this Strategy contributes to, and the relative weight of each contribution. Weights need not sum to 100%.', 'حدّد برامج المؤسسة التي تساهم فيها هذه الاستراتيجية والوزن النسبي لكل مساهمة. لا يلزم أن يكون مجموع الأوزان 100%.')}>
      <ProgramsField t={t} />
    </ToggleSection>
  );
}
export function ToggleSectionSample({ p, t }: { p: ToggleSectionVariantProps; t: T }) {
  return <ProgramsToggle t={t} checked={p.checked} disabled={p.disabled} />;
}
