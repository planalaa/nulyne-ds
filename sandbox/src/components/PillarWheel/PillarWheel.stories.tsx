import preview from '../../../.storybook/preview';
import { sample } from '../shared/story';
import { PillarWheel } from './PillarWheel';
import { PillarWheelSample } from './PillarWheel.preview';

const meta = preview.meta({ title: 'Components/Data display/PillarWheel', component: PillarWheel, args: { value: '', label: '', pillars: [] }, render: (_a, { globals }) => <PillarWheelSample t={(en, ar) => sample(globals, en, ar)} /> });
export const Default = meta.story({});
/** The only Figma variant (dir only). */
export const AllVariants = meta.story({});
export const FourPillars = meta.story({ render: (_a, { globals }) => <PillarWheelSample count={4} t={(en, ar) => sample(globals, en, ar)} /> });
