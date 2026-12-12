import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { FormulaBuilder, type FormulaToken } from './FormulaBuilder';
import { figmaVariants } from './FormulaBuilder.variants';

/** Parameter names are data (English in both directions in Figma); the expression stays LTR. */
export const sampleTokens: FormulaToken[] = [
  { kind: 'operator', label: '(' }, { kind: 'parameter', label: 'Revenue' }, { kind: 'operator', label: '−' }, { kind: 'parameter', label: 'Cost' },
  { kind: 'operator', label: ')' }, { kind: 'operator', label: '/' }, { kind: 'parameter', label: 'Revenue' }, { kind: 'operator', label: '×' }, { kind: 'number', label: '100' },
];
const formula = '(Revenue − Cost) / Revenue × 100';
function Editable() {
  const [tokens, setTokens] = useState(sampleTokens);
  return <FormulaBuilder value={tokens} formula={formula} onRemoveToken={(i) => setTokens((t) => t.filter((_, j) => j !== i))} />;
}
const meta = preview.meta({ title: 'Components/Formula builder/FormulaBuilder', component: FormulaBuilder, args: { value: [] }, render: () => <Editable /> });
export const Default = meta.story({});
export const ReadOnly = meta.story({ render: () => <FormulaBuilder mode="readOnly" value={sampleTokens} formula={formula} /> });
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-page-header-preview-width)', maxInlineSize: '100%' }}><FormulaBuilder {...p} value={sampleTokens} formula={formula} /></div>} /> });
