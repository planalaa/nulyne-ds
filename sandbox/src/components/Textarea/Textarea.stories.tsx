import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { Textarea } from './Textarea';
import { figmaVariants } from './Textarea.variants';

type G = Record<string, unknown>;
const texts = (g: G) => ({
  label: sample(g, 'Description', 'الوصف'),
  placeholder: sample(g, 'Enter description', 'أدخل الوصف'),
  value: sample(g, 'Measures how well the organisation delivers its strategy.', 'يقيس مدى نجاح الجهة في تنفيذ استراتيجيتها.'),
  error: sample(g, 'Helper text', 'نص مساعد'),
});

const meta = preview.meta({
  title: 'Components/TextInput/Textarea',
  component: Textarea,
  args: { hasLabel: true, hasCounter: false, maxLength: 500 },
  render: (args, { globals }) => {
    const t = texts(globals);
    return <Textarea label={t.label} placeholder={t.placeholder} {...args} />;
  },
});

export const Default = meta.story({});

/** Every Figma variant (without dir). Focus is forced. */
export const AllVariants = meta.story({
  render: (args, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={({ isFilled, hasError, ...p }) => {
        const t = texts(globals);
        return (
          <div style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}>
            <Textarea {...args} {...p} label={t.label} placeholder={t.placeholder} defaultValue={isFilled ? t.value : undefined} error={hasError ? t.error : undefined} />
          </div>
        );
      }}
    />
  ),
});

export const FocusVisible = meta.story({ parameters: pseudo.focusVisible, play: async ({ canvasElement }) => canvasElement.querySelector('textarea')?.focus() });
export const WithCounter = meta.story({ args: { hasCounter: true } });
export const Error = meta.story({ args: { error: 'Helper text' } });
export const Disabled = meta.story({ args: { disabled: true } });
export const Required = meta.story({ args: { isRequired: true, hasHelperText: true, helperText: 'Helper text' } });
