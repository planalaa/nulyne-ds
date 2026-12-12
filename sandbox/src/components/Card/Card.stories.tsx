import preview from '../../../.storybook/preview';
import { CardHeader } from '../CardHeader';
import { CardText } from '../CardText';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Card } from './Card';
import { figmaVariants } from './Card.variants';

type G = Record<string, unknown>;
const body = (g: G) => (
  <>
    <CardHeader title={sample(g, 'Leadership & Vision', 'القيادة والرؤية')} />
    <CardText>{sample(g, 'Defines the direction and priorities of the organization.', 'يحدد اتجاه المؤسسة وأولوياتها.')}</CardText>
  </>
);
const meta = preview.meta({ title: 'Components/Card/Card', component: Card, render: (args, { globals }) => <div style={{ inlineSize: 'var(--nl-filter-bar-filter-width)' }}><Card {...args}>{body(globals)}</Card></div> });
export const Default = meta.story({});
export const Selected = meta.story({ args: { isSelected: true } });
export const Tinted = meta.story({ args: { surface: 'tinted' } });
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--nl-filter-bar-filter-width)' }}><Card {...p}>{body(globals)}</Card></div>} /> });
