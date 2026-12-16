import preview from '../../../.storybook/preview';
import '../shared/ChartFigure.css';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { BarChartColumn } from './BarChartColumn';
import { figmaVariants } from './BarChartColumn.variants';

const meta = preview.meta({ title: 'Components/Data display/BarChartColumn', component: BarChartColumn, args: { value: 86 }, render: (args, { globals }) => <div style={{ inlineSize: 'var(--sandbox-bar-column-width)' }}><BarChartColumn {...args} valueLabel={`${args.value}%`} label={sample(globals, 'Trusted Infrastructure', 'البنية التحتية الموثوقة')} /></div> });
export const Default = meta.story({});
/** Max 2 lines; a cut name is in a Tooltip on hover and keyboard focus. */
export const LongLabel = meta.story({ render: (args, { globals }) => <div style={{ inlineSize: 'var(--sandbox-bar-column-width)', marginInline: 'auto' }}><BarChartColumn {...args} valueLabel="86%" label={sample(globals, 'Trusted Infrastructure and Investment', 'البنية التحتية الموثوقة والاستثمار المستدام')} /></div> });
/** All 8 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-bar-column-width)' }}><BarChartColumn {...p} value={p.tone === 'error' ? 47 : p.tone === 'warning' ? 58 : 86} valueLabel={p.tone === 'error' ? '47%' : p.tone === 'warning' ? '58%' : '86%'} label={sample(globals, 'Trusted Infrastructure', 'البنية التحتية الموثوقة')} /></div>} /> });
