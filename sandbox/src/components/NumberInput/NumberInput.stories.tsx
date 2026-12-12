import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo } from '../shared/story';
import { NumberInput } from './NumberInput';
import { figmaVariants } from './NumberInput.variants';

const meta = preview.meta({
  title: 'Components/TextInput/NumberInput',
  component: NumberInput,
  args: { defaultValue: 1, min: 0, max: 10, size: 'sm', 'aria-label': 'Quantity' },
});

export const Default = meta.story({});

/** Every Figma variant (without dir). Focus is forced. */
export const AllVariants = meta.story({
  render: (args) => <VariantMatrix variants={figmaVariants} render={(p) => <NumberInput {...args} {...p} />} />,
});

export const FocusVisible = meta.story({ parameters: pseudo.focusVisible, play: async ({ canvasElement }) => canvasElement.querySelector('input')?.focus() });
export const AtMinimum = meta.story({ args: { defaultValue: 0 } });
export const AtMaximum = meta.story({ args: { defaultValue: 10 } });
export const Disabled = meta.story({ args: { disabled: true } });
export const ReadOnly = meta.story({ args: { readOnly: true } });

export const SizeSm = meta.story({ args: { size: 'sm' } });
export const SizeMd = meta.story({ args: { size: 'md' } });
export const SizeLg = meta.story({ args: { size: 'lg' } });
