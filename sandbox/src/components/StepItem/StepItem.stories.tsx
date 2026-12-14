import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { StepItem } from './StepItem';
import { figmaVariants } from './StepItem.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ label: sample(g, 'Questions', 'الأسئلة'), number: sample(g, '2', '2'), description: sample(g, 'Short description', 'وصف قصير') });
const ol = { margin: 0, padding: 0 };

const meta = preview.meta({ title: 'Components/Stepper/StepItem', component: StepItem, args: { layout: 'stacked', state: 'current', hasDescription: true }, render: (args, { globals }) => <ol style={ol}><StepItem {...args} {...copy(globals)} /></ol> });
export const Default = meta.story({});
/** All 6 Figma variants (without dir): layout × state. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ol style={ol}><StepItem {...p} {...copy(globals)} /></ol>} /> });
export const Inline = meta.story({ args: { layout: 'inline' } });
export const Complete = meta.story({ args: { state: 'complete' } });
export const Upcoming = meta.story({ args: { state: 'upcoming' } });
export const WithoutDescription = meta.story({ args: { hasDescription: false } });
