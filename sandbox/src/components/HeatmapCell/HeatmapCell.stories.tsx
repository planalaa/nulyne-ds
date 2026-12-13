import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { HeatmapCell } from './HeatmapCell';
import { figmaVariants } from './HeatmapCell.variants';

type G = Record<string, unknown>;
const cell = (g: G, p: (typeof figmaVariants)[number]['props'], isSelected = false) => (
  <div style={{ inlineSize: 'var(--sandbox-heatmap-cell-width)' }}>
    <HeatmapCell {...p} isSelected={isSelected} count={p.severity === 'none' ? '–' : sample(g, '2', '٢')} aria-label={sample(g, `${p.severity} severity, ${p.intensity} likelihood: 2 risks`, `خطورة ${p.severity}، احتمال ${p.intensity}: ٢ مخاطر`)} />
  </div>
);
const meta = preview.meta({ title: 'Components/Data display/HeatmapCell', component: HeatmapCell, args: { count: '' }, render: (_a, { globals }) => cell(globals, { severity: 'severe', intensity: 'high' }) });
export const Default = meta.story({});
export const Selected = meta.story({ render: (_a, { globals }) => cell(globals, { severity: 'severe', intensity: 'high' }, true) });
/** All 16 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => cell(globals, p)} /> });
