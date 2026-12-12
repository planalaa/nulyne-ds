import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { CardText } from './CardText';
import { figmaVariants } from './CardText.variants';

type G = Record<string, unknown>;
const text = (g: G) => sample(g, 'Capability Maturity Model Integration for Development.', 'نموذج تكامل نضج القدرات للتطوير.');
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };

const meta = preview.meta({
  title: 'Components/Card/CardText',
  component: CardText,
  args: { type: 'description' },
  render: (args, { globals }) => <div style={width}><CardText {...args}>{text(globals)}</CardText></div>,
});

export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><CardText {...p}>{text(globals)}</CardText></div>} /> });
export const Subtitle = meta.story({ args: { type: 'subtitle' } });
