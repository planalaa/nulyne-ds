import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { CardActions } from './CardActions';
import { figmaVariants } from './CardActions.variants';

type G = Record<string, unknown>;
const buttons = (g: G, actions: 'one' | 'two') =>
  actions === 'one' ? (
    <Button variant="secondary" size="lg">{sample(g, 'View Assessment', 'عرض التقييم')}</Button>
  ) : (
    <>
      <Button variant="brandSubtle" size="md">{sample(g, 'View Model', 'عرض النموذج')}</Button>
      <Button variant="primary" size="md">{sample(g, 'Start Assessment', 'بدء التقييم')}</Button>
    </>
  );
const width = { inlineSize: 'var(--nl-filter-bar-search-max-width)' };
const meta = preview.meta({ title: 'Components/Card/CardActions', component: CardActions, render: (_a, { globals }) => <div style={width}><CardActions>{buttons(globals, 'two')}</CardActions></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={width}><CardActions>{buttons(globals, p.actions)}</CardActions></div>} /> });
