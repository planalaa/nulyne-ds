import preview from '../../../.storybook/preview';
import { Button } from '../Button';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { FormFooter } from './FormFooter';
import { figmaVariants } from './FormFooter.variants';

type G = Record<string, unknown>;
const props = (g: G) => ({
  cancelAction: <Button variant="ghost" size="lg">{sample(g, 'Cancel', 'إلغاء')}</Button>,
  secondaryAction: <Button variant="secondary" size="lg">{sample(g, 'Save Draft', 'حفظ كمسودة')}</Button>,
  primaryAction: <Button size="lg">{sample(g, 'Publish', 'نشر')}</Button>,
});
const meta = preview.meta({ title: 'Components/Page header & footer/FormFooter', component: FormFooter, args: { layout: 'bar' }, render: (args, { globals }) => <FormFooter {...args} {...props(globals)} /> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <FormFooter {...p} {...props(globals)} />} /> });
export const WithMessage = meta.story({ render: (_a, { globals }) => <FormFooter layout="inline" message={sample(globals, 'You can submit the assessment now.', 'يمكنك إرسال التقييم الآن.')} primaryAction={<Button size="lg">{sample(globals, 'Submit Assessment', 'إرسال التقييم')}</Button>} /> });
