import { Check, Eye, Plus } from 'lucide-react';
import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Alert } from '../Alert';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { FormulaBuilderVariantProps } from './FormulaBuilder.variants';
import './FormulaBuilder.css';

export type FormulaToken = { kind: 'parameter' | 'operator' | 'number'; label: string };

export interface FormulaBuilderProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `expression` slot: the tokens, always left to right. */
  value: FormulaToken[];
  /** Figma `mode`: edit has the toolbar; readOnly (KPI detail) has none. */
  mode?: FormulaBuilderVariantProps['mode'];
  /** Figma `formula`: the preview text, e.g. "(Revenue − Cost) / Revenue × 100". */
  formula?: string;
  /** Figma `hasPreview` + `previewLabel` / `previewLabelAr`. */
  hasPreview?: boolean;
  previewLabel?: ReactNode;
  /** Figma `hasValidation`: the success Alert. */
  hasValidation?: boolean;
  validationMessage?: ReactNode;
  /** Edit: Backspace / Delete on a focused token (handoff a11y suggestion). */
  onRemoveToken?: (index: number) => void;
  onAddParameter?: () => void;
  onAddOperator?: () => void;
  onAddFunction?: () => void;
  onValidate?: () => void;
  onPreview?: () => void;
}

/** Handoff 25 Nov FormulaBuilder. The expression is a list of tokens and stays LTR in RTL pages. */
export function FormulaBuilder({ value, mode = 'edit', formula, hasPreview = true, previewLabel, hasValidation = true, validationMessage, onRemoveToken, onAddParameter, onAddOperator, onAddFunction, onValidate, onPreview, className, ...rest }: FormulaBuilderProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const isEdit = mode === 'edit';
  const l = isRtl
    ? { expr: 'المعادلة', param: 'إضافة معامل', op: 'إضافة عامل', fn: 'إضافة دالة', validate: 'التحقق من المعادلة', preview: 'معاينة النتيجة', previewLabel: 'معاينة المعادلة', valid: 'المعادلة صحيحة — تم التعرف على جميع المعاملات' }
    : { expr: 'Formula', param: 'Add Parameter', op: 'Add Operator', fn: 'Add Function', validate: 'Validate Formula', preview: 'Preview Result', previewLabel: 'Preview formula', valid: 'Formula is valid — all parameters resolved' };
  const onTokenKey = (i: number) => (e: KeyboardEvent<HTMLLIElement>) => {
    if (isEdit && (e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault();
      // Keys are indexes: the previous token's node stays, so focus it first (the first token keeps its own node).
      const prev = e.currentTarget.previousElementSibling as HTMLElement | null;
      prev?.focus();
      onRemoveToken?.(i);
    }
  };
  return (
    <div ref={ref} className={cx('nl-formula-builder', `nl-formula-builder--${mode}`, className)} {...rest}>
      <ul className="nl-formula-builder__expression" dir="ltr" aria-label={l.expr}>
        {value.map((t, i) => (
          <li key={i} className="nl-formula-builder__token" tabIndex={isEdit ? 0 : undefined} onKeyDown={onTokenKey(i)}>
            {t.kind === 'number' ? <span className="nl-formula-builder__number">{t.label}</span> : <Badge tone={t.kind === 'parameter' ? 'info' : 'warning'}>{t.label}</Badge>}
          </li>
        ))}
      </ul>
      {isEdit && (
        <div className="nl-formula-builder__toolbar">
          <div className="nl-formula-builder__group">
            <Button variant="outline" size="sm" hasLeadingIcon leadingIcon={Plus} onClick={onAddParameter}>{l.param}</Button>
            <Button variant="outline" size="sm" onClick={onAddOperator}>{l.op}</Button>
            <Button variant="outline" size="sm" onClick={onAddFunction}>{l.fn}</Button>
          </div>
          <div className="nl-formula-builder__group">
            <Button variant="outline" size="sm" hasLeadingIcon leadingIcon={Check} onClick={onValidate}>{l.validate}</Button>
            <Button variant="outline" size="sm" hasLeadingIcon leadingIcon={Eye} onClick={onPreview}>{l.preview}</Button>
          </div>
        </div>
      )}
      {hasPreview && (
        <div className="nl-formula-builder__preview">
          <span className="nl-formula-builder__preview-label">{previewLabel ?? l.previewLabel}</span>
          <span className="nl-formula-builder__formula" dir="ltr">{formula}</span>
        </div>
      )}
      {hasValidation && (
        <div aria-live="polite">
          <Alert tone="success" description={validationMessage ?? l.valid} />
        </div>
      )}
    </div>
  );
}
