import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { PillarWheelPoint } from './PillarWheelPoint';
import { figmaVariants } from './PillarWheelPoint.variants';

const meta = preview.meta({ title: 'Components/Data display/PillarWheelPoint', component: PillarWheelPoint, args: { label: '', value: '' }, render: (_a, { globals }) => <PillarWheelPoint label={sample(globals, 'Service Modernization', 'تحديث الخدمات')} value="47%" /> });
export const Default = meta.story({});
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <PillarWheelPoint {...p} label={sample(globals, 'Service Modernization', 'تحديث الخدمات')} value="47%" />} /> });
