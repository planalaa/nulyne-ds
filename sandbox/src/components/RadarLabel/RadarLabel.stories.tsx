import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { RadarLabel } from './RadarLabel';
import { figmaVariants } from './RadarLabel.variants';

const meta = preview.meta({ title: 'Components/Data display/RadarLabel', component: RadarLabel, args: { label: '' }, render: (_a, { globals }) => <RadarLabel tone="success" label={sample(globals, 'Strategy', 'الاستراتيجية')} value="86%" /> });
export const Default = meta.story({});
/** All 4 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <RadarLabel tone={p.tone} label={sample(globals, 'Strategy', 'الاستراتيجية')} value="86%" />} /> });
