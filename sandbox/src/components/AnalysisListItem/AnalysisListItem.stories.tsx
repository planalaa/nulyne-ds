import preview from '../../../.storybook/preview';
import { Badge } from '../Badge';
import { CardMetaItem } from '../CardMetaItem';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { AnalysisListItem } from './AnalysisListItem';
import { figmaVariants } from './AnalysisListItem.variants';

type G = Record<string, unknown>;
const props = (g: G, closing: boolean) => ({
  code: 'P-01',
  title: sample(g, 'Digital service portal', 'بوابة الخدمات الرقمية'),
  status: <Badge tone="error">{sample(g, 'Delayed', 'متأخر')}</Badge>,
  secondaryStatus: <Badge tone="error">{sample(g, 'Overdue', 'متجاوز')}</Badge>,
  performance: <Badge variant="outline" tone="error">68%</Badge>,
  source: <CardMetaItem type="status" tone={closing ? 'warning' : 'success'} label={sample(g, 'AI-edited', 'معدّل بالذكاء الاصطناعي')} />,
});
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta = preview.meta({ title: 'Components/Analysis parts/AnalysisListItem', component: AnalysisListItem, args: { isSelected: false, isClosing: false }, render: (args, { globals }) => <div style={width}><AnalysisListItem {...args} {...props(globals, args.isClosing ?? false)} /></div> });
export const Default = meta.story({});
/** All 4 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><AnalysisListItem {...p} {...props(globals, p.isClosing)} /></div>} /> });
