import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { MetricCard } from './MetricCard';
import { figmaVariants } from './MetricCard.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ label: sample(g, 'Project status', 'حالة المشروع'), value: sample(g, 'At risk', 'معرّض للخطر'), detail: sample(g, '3 KPIs behind target', '3 مؤشرات متأخرة') });
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta = preview.meta({ title: 'Components/Activity & RACI/MetricCard', component: MetricCard, args: { tone: 'neutral', surface: 'card', hasDetail: true }, render: (args, { globals }) => <div style={width}><MetricCard {...args} {...copy(globals)} /></div> });
export const Default = meta.story({});
/** All 10 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><MetricCard {...p} {...copy(globals)} /></div>} /> });
export const WithProgressAndHelp = meta.story({ args: { surface: 'outline', progress: 52, hasHelp: true, helpLabel: 'About this metric' } });
