import { Search, X } from 'lucide-react';
import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { TextInput } from './TextInput';
import { figmaVariants, type TextInputVariantProps } from './TextInput.variants';

type G = Record<string, unknown>;
/** Figma sample texts (Arabic samples are our own). */
const texts = (g: G, type: TextInputVariantProps['type']) => ({
  label: sample(g, 'Label', 'التسمية'),
  placeholder: type === 'phone' ? sample(g, 'Phone number', 'رقم الهاتف') : sample(g, 'Enter text', 'أدخل النص'),
  value: type === 'phone' ? '0955 123 456' : sample(g, 'Sara Ali', 'سارة علي'),
  error: sample(g, 'Error message', 'رسالة خطأ'),
});

const meta = preview.meta({
  title: 'Components/TextInput/TextInput',
  component: TextInput,
  args: { hasLabel: true, isRequired: false, hasLeadingIcon: true, hasAddonIcon: true, leadingIcon: Search, hasTrailingIcon: false, trailingIcon: X, type: 'default', size: 'md' },
  argTypes: { leadingIcon: { control: false }, trailingIcon: { control: false } },
  render: (args, { globals }) => {
    const t = texts(globals, args.type ?? 'default');
    return <TextInput label={t.label} placeholder={t.placeholder} {...args} />;
  },
});

export const Default = meta.story({});

/** Every Figma variant (without dir): type × size × state. Focus is forced. */
export const AllVariants = meta.story({
  render: (args, { globals }) => (
    <VariantMatrix
      variants={figmaVariants}
      render={({ isFilled, hasError, ...p }) => {
        const t = texts(globals, p.type);
        return (
          <div style={{ inlineSize: 'var(--nl-filter-bar-filter-width)' }}>
            <TextInput {...args} {...p} label={t.label} placeholder={t.placeholder} defaultValue={isFilled ? t.value : undefined} error={hasError ? t.error : undefined} />
          </div>
        );
      }}
    />
  ),
});

export const FocusVisible = meta.story({ parameters: pseudo.focusVisible, play: async ({ canvasElement }) => canvasElement.querySelector('input')?.focus() });
export const Filled = meta.story({ args: { defaultValue: 'Sara Ali' } });
export const Error = meta.story({ args: { error: 'Error message' } });
export const Disabled = meta.story({ args: { disabled: true } });
export const ReadOnly = meta.story({ args: { readOnly: true, defaultValue: '3.5' } });
export const Required = meta.story({ args: { isRequired: true } });
export const WithHelperAndMeta = meta.story({ args: { hasHelperText: true, helperText: 'Helper text', hasLabelMeta: true, labelMeta: '· max 2,000' } });
export const AddonText = meta.story({ args: { hasAddonIcon: false, hasAddonText: true, addonText: 'https://' } });

export const TypeDefault = meta.story({ args: { type: 'default' } });
export const TypeIconInside = meta.story({ args: { type: 'iconInside' } });
export const TypePhone = meta.story({ args: { type: 'phone' } });
export const SizeMd = meta.story({ args: { size: 'md' } });
export const SizeSm = meta.story({ args: { size: 'sm' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
/** state=error: `error` with no text shows `helperText` as the error message, even without `hasHelperText` (Figma 20 Dec). */
export const ErrorFromHelperText = meta.story({ args: { error: true, helperText: 'Pillar Name Is Required' } });
