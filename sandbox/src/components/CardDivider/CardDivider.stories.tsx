import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { CardDivider } from './CardDivider';
import { figmaVariants } from './CardDivider.variants';

const box = { display: 'flex', flexDirection: 'column', inlineSize: 'var(--nl-filter-bar-search-max-width)' } as const;

const meta = preview.meta({ title: 'Components/Card/CardDivider', component: CardDivider, args: { variant: 'solid' }, render: (args) => <div style={box}><CardDivider {...args} /></div> });

export const Default = meta.story({});
/** Both Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><CardDivider {...p} /></div>} /> });
export const Dashed = meta.story({ args: { variant: 'dashed' } });
