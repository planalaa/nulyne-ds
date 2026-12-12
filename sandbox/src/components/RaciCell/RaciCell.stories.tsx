import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { RaciCell } from './RaciCell';
import { figmaVariants } from './RaciCell.variants';

const meta = preview.meta({ title: 'Components/Activity & RACI/RaciCell', component: RaciCell, args: { state: 'allowed' } });

export const Default = meta.story({});
/** All 3 Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <RaciCell {...p} />} /> });
export const Denied = meta.story({ args: { state: 'denied' } });
export const None = meta.story({ args: { state: 'none' } });
