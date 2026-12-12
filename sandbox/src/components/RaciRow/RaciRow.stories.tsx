import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { RaciRow } from './RaciRow';
import { figmaVariants } from './RaciRow.variants';

type G = Record<string, unknown>;
const table = (rows: React.ReactNode) => <table style={{ borderCollapse: 'separate', borderSpacing: '0 var(--nl-space-xs)', inlineSize: 'var(--nl-filter-bar-search-max-width)' }}><tbody>{rows}</tbody></table>;
const row = (g: G, variant: 'header' | 'row' | 'note') => (
  <RaciRow variant={variant} note={sample(g, 'System auto-logged', 'يُسجَّل تلقائياً')}>
    {variant === 'header' ? sample(g, 'Action', 'الإجراء') : sample(g, 'Edit KPI parameters', 'تعديل معايير المؤشر')}
  </RaciRow>
);
const meta = preview.meta({ title: 'Components/Activity & RACI/RaciRow', component: RaciRow, render: (_a, { globals }) => table(<>{row(globals, 'header')}{row(globals, 'row')}{row(globals, 'note')}</>) });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => table(row(globals, p.variant))} /> });
