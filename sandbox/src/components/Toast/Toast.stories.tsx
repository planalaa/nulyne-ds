import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Toast } from './Toast';
import { figmaVariants } from './Toast.variants';

type G = Record<string, unknown>;
const msg = (g: G) => sample(g, 'Analysis saved.', 'تم حفظ التحليل.');
const act = (g: G) => ({ label: sample(g, 'Show coverage', 'إظهار التغطية') });

const meta = preview.meta({ title: 'Components/Alert/Toast', component: Toast, args: { tone: 'neutral', hasAction: false, hasDismiss: false }, render: (args, { globals }) => <Toast {...args} message={msg(globals)} action={act(globals)} /> });
export const Default = meta.story({});
/** All 3 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <Toast {...p} message={msg(globals)} />} /> });
export const Progress = meta.story({ args: { tone: 'progress' } });
export const Error = meta.story({ args: { tone: 'error', hasDismiss: true } });
export const WithAction = meta.story({ args: { hasAction: true, hasDismiss: true } });
