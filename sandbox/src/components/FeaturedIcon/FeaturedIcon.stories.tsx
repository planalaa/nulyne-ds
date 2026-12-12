import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { FeaturedIcon } from './FeaturedIcon';
import { figmaVariants } from './FeaturedIcon.variants';

const meta = preview.meta({ title: 'Helpers/Data display/FeaturedIcon', component: FeaturedIcon, args: { tone: 'info' } });
export const Default = meta.story({});
/** All 6 Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <FeaturedIcon {...p} />} /> });
