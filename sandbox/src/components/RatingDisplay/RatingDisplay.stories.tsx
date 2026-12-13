import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { RatingDisplay } from './RatingDisplay';
import { figmaVariants } from './RatingDisplay.variants';

const meta = preview.meta({ title: 'Components/Data display/RatingDisplay', component: RatingDisplay, args: { value: 4 }, render: (args, { globals }) => <RatingDisplay {...args} label={sample(globals, 'Priority', 'الأولوية')} /> });
export const Default = meta.story({});
export const WithoutValue = meta.story({ args: { showValue: false } });
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <RatingDisplay value={p.value} label={sample(globals, 'Priority', 'الأولوية')} />} /> });
