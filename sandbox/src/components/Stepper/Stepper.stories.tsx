import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { Stepper } from './Stepper';
import { figmaVariants } from './Stepper.variants';

type G = Record<string, unknown>;
const steps = (g: G, n: number) => [sample(g, 'Configuration', 'الإعداد'), sample(g, 'Questions', 'الأسئلة'), sample(g, 'Participants', 'المشاركون'), sample(g, 'Schedule', 'الجدولة'), sample(g, 'Review', 'المراجعة'), sample(g, 'Publish', 'النشر')].slice(0, n).map((label) => ({ label, description: sample(g, 'Short description', 'وصف قصير') }));
const meta = preview.meta({ title: 'Components/Stepper/Stepper', component: Stepper, args: { steps: [], activeStep: 1 }, render: (args, { globals }) => <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}><Stepper aria-label={sample(globals, 'Steps', 'الخطوات')} activeStep={args.activeStep} steps={steps(globals, 3)} /></div> });
export const Default = meta.story({});
/** All 5 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}><Stepper aria-label={sample(globals, 'Steps', 'الخطوات')} orientation={p.orientation} activeStep={1} steps={steps(globals, p.count)} /></div>} /> });
